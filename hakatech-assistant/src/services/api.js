export async function fetchData(endpoint) {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({ endpoint, data: [] })
    }, 300)
  })
}
