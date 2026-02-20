let URL = "https://fakestoreapi.com/products";
const container = document.getElementById("product");
const errorDiv = document.getElementById("errorMessage");

fetch(URL)
    .then(resp => {

        if (!resp.ok) {
            throw new Error("Failed to fetch products");
        }

        return resp.json();
    })
    .then(products => {

        products.forEach(product => {

            const card = document.createElement("div");
            card.className = "card";

            const img = document.createElement("img");
            img.src = product.image;

            const title = document.createElement("h3");
            title.textContent = product.title;

            card.appendChild(img);
            card.appendChild(title);

            container.appendChild(card);
        });

    })
    .catch(error => {
        errorDiv.textContent = error.message;
    });