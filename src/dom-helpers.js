const productsList = document.querySelector('#products-list');
const productCount = document.querySelector('#product-count');
const productDetails = document.querySelector('#product-details');

export const renderProducts = (products) => {
    productsList.innerHTML = '';
    productCount.textContent = products.length;

    products.forEach((product) => {
        const li = document.createElement('li');
        const img = document.createElement('img');
        const title = document.createElement('h3');
        const price = document.createElement('p');

        img.src = product.thumbnail;
        img.alt = product.title;
        title.textContent = product.title;
        price.textContent = product.price;
        li.dataset.productId = product.id;

        li.append(img, title, price);
        productsList.append(li);
    });

};


export const renderProductDetails = (product) => {
    const productTitle = document.querySelector('#product-title');
    const productThumbnail = document.querySelector('#product-thumbnail');
    const productPrice = document.querySelector('#product-price');
    const productDescription = document.querySelector('#product-description');
    const productRating = document.querySelector('#product-rating');

    productDetails.classList.remove('hidden');

    productTitle.textContent = product.title;
    productThumbnail.src = product.thumbnail;
    productThumbnail.alt = product.title;
    productPrice.textContent = product.price;
    productDescription.textContent = product.description;
    productRating.textContent = product.rating;
};
