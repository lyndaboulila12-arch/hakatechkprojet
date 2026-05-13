from datetime import datetime, timedelta
from flask import Flask, render_template, redirect, url_for, request, flash
from models import db, Medication, Alert

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///smartpharma.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["SECRET_KEY"] = "change-this-secret-key"

db.init_app(app)

SALES_HISTORY = [
    {"date": datetime.utcnow().strftime("%Y-%m-%d"), "medication": "Aspirine", "quantity": 5, "revenue": 24.95},
    {"date": datetime.utcnow().strftime("%Y-%m-%d"), "medication": "Vitamine D", "quantity": 3, "revenue": 18.75},
]


def initialize_database():
    with app.app_context():
        db.create_all()
        if Medication.query.count() == 0:
            initial_stock = [
                Medication(name="Aspirine", batch_number="ASP-2026-01", quantity=120, expiry_date=datetime.utcnow() + timedelta(days=210), price=4.99, location="Rayon A"),
                Medication(name="Vitamine D", batch_number="VITD-2026-08", quantity=80, expiry_date=datetime.utcnow() + timedelta(days=75), price=6.25, location="Rayon B"),
                Medication(name="Insuline", batch_number="INS-2026-03", quantity=40, expiry_date=datetime.utcnow() + timedelta(days=28), price=28.50, location="Réfrigérateur"),
                Medication(name="Antibiotique", batch_number="ANTB-2025-12", quantity=15, expiry_date=datetime.utcnow() + timedelta(days=18), price=12.75, location="Rayon C"),
                Medication(name="Sirop Toux", batch_number="SIROP-2026-05", quantity=52, expiry_date=datetime.utcnow() + timedelta(days=118), price=8.90, location="Rayon D"),
            ]
            db.session.bulk_save_objects(initial_stock)
            db.session.commit()
            generate_expiry_alerts()


def generate_expiry_alerts():
    threshold = datetime.utcnow() + timedelta(days=30)
    medications = Medication.query.filter(Medication.expiry_date <= threshold).all()
    for medication in medications:
        message = f"{medication.name} (lot {medication.batch_number}) arrive à expiration le {medication.expiry_date.strftime('%d %b %Y')}"
        alert = Alert(medication_id=medication.id, message=message, level="warning")
        db.session.add(alert)
    db.session.commit()


@app.route("/")
@app.route("/dashboard")
def dashboard():
    medications = Medication.query.all()
    alerts = Alert.query.order_by(Alert.created_at.desc()).limit(6).all()
    expiry_soon = Medication.query.filter(Medication.expiry_date <= datetime.utcnow() + timedelta(days=30)).count()
    stats = {
        "total_medications": Medication.query.count(),
        "expiring_soon": expiry_soon,
        "total_stock": sum(m.quantity for m in medications),
        "total_revenue": sum(sale["revenue"] for sale in SALES_HISTORY),
    }

    return render_template(
        "dashboard.html",
        stats=stats,
        alerts=alerts,
    )


@app.route("/inventory")
def inventory():
    medications = Medication.query.order_by(Medication.expiry_date.asc()).all()
    return render_template("inventory.html", medications=medications)


@app.route("/alerts")
def alerts():
    alerts = Alert.query.order_by(Alert.created_at.desc()).all()
    return render_template("alerts.html", alerts=alerts)


@app.route("/sales", methods=["GET", "POST"])
def sales():
    if request.method == "POST":
        medication_id = request.form.get("medication_id")
        quantity = int(request.form.get("quantity", 0))
        medication = Medication.query.get(medication_id)
        if not medication:
            flash("Médicament introuvable.", "danger")
            return redirect(url_for("sales"))
        if quantity <= 0 or quantity > medication.quantity:
            flash("Quantité invalide ou insuffisante.", "danger")
            return redirect(url_for("sales"))

        medication.quantity -= quantity
        sale_amount = quantity * medication.price
        SALES_HISTORY.insert(0, {
            "date": datetime.utcnow().strftime("%Y-%m-%d"),
            "medication": medication.name,
            "quantity": quantity,
            "revenue": round(sale_amount, 2),
        })
        db.session.commit()

        if medication.quantity <= 10:
            alert = Alert(
                medication_id=medication.id,
                message=f"Stock faible : {medication.name} reste seulement {medication.quantity} unités.",
                level="info",
            )
            db.session.add(alert)
            db.session.commit()

        flash(f"Vente enregistrée : {quantity} x {medication.name}", "success")
        return redirect(url_for("sales"))

    medications = Medication.query.order_by(Medication.name.asc()).all()
    revenue = round(sum(item["revenue"] for item in SALES_HISTORY), 2)
    return render_template("sales.html", medications=medications, sales_history=SALES_HISTORY, revenue=revenue)


if __name__ == "__main__":
    initialize_database()
    app.run(debug=True, host="0.0.0.0")
