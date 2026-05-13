from datetime import datetime, timedelta
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Medication(db.Model):
    __tablename__ = "medications"
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    batch_number = db.Column(db.String(60), nullable=False)
    quantity = db.Column(db.Integer, nullable=False, default=0)
    expiry_date = db.Column(db.DateTime, nullable=False)
    price = db.Column(db.Float, nullable=False)
    location = db.Column(db.String(100), nullable=True)

    def is_expiring_soon(self, warning_days=30):
        return self.expiry_date <= datetime.utcnow() + timedelta(days=warning_days)

    def __repr__(self):
        return f"<Medication {self.name} ({self.batch_number})>"

class Alert(db.Model):
    __tablename__ = "alerts"
    id = db.Column(db.Integer, primary_key=True)
    medication_id = db.Column(db.Integer, db.ForeignKey("medications.id"), nullable=False)
    message = db.Column(db.Text, nullable=False)
    level = db.Column(db.String(20), nullable=False, default="info")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    medication = db.relationship("Medication", backref=db.backref("alerts", lazy=True))

    def __repr__(self):
        return f"<Alert {self.level}: {self.message[:30]}...>"
