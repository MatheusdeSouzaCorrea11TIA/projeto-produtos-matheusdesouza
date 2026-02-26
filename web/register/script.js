const productName = document.getElementById("name")
const price = document.getElementById("price")
const quantity = document.getElementById("quantity")
const category = document.getElementById("category")
const description = document.getElementById("description")

const form = document.querySelector("form")

form.addEventListener("submit", (e) => registerProduct(e))

async function registerProduct(e) {
    e.preventDefault()

    let data = {
        name: productName.value,
        price: price.value,
        quantity: quantity.value,
        category: category.value,
        description: description.value
    }

    let response = await fetch("http://localhost:3000/register",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    }).then(response => response.json())

    console.log(response)
}