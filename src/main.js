import { getProducts, getProductById, searchProducts } from "./fetch-helpers";
import { renderProducts, renderProductDetails } from "./dom-helpers";

const productsList = document.querySelector('#products-list');
const form = document.querySelector('#search-form');
const errorMessage = document.querySelector('#error-message');

getProducts().then((products) => {
    if (products.error) {
        errorMessage.textContent = products.error.message;
    } else {
        renderProducts(products.data);
    }
});

productsList.addEventListener('click', (event) => {
    const closestLi = event.target.closest('li');

    if (!closestLi) {
        return;
    }

    getProductById(closestLi.dataset.productId).then((product) => {
        if (product.error) {
            errorMessage.textContent = product.error.message;

        } else {
            renderProductDetails(product.data);
        }
    });

});

form.addEventListener('submit', async (event) => {
    try {
        event.preventDefault();

        const query = form.elements.query.value;
        const searchedProducts = await searchProducts(query);

        renderProducts(searchedProducts.data.products);
        form.reset();
    }
    catch (error) {
        errorMessage.textContent = product.error.message;
    }
});