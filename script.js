document.addEventListener("DOMContentLoaded", () => {
    console.log("Page chargée !");
});
let panier = [];

function commander(produit) {
    panier.push(produit);
    afficherPanier();
}

function afficherPanier() {
    const ul = document.getElementById("panier");
    ul.innerHTML = "";
    panier.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
}
