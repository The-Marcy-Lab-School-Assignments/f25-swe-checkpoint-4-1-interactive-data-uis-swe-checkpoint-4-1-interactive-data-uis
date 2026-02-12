export const renderProducts = (products) => {

    const ul = document.getElementById('products-list')
    const productsList = document.getElementById('productsList')
    const productCount = document.getElementById('productCount')
    productsList.innerHTML = ''
    productCount.textContent = products.length

    products.forEach((product) =>{
    const newLi = document.createElement('li')
    const newImg = document.createElement('img')
    const newH3 = document.createElement('h3')
    const newP = document.createElement('p')

    newImg.src = product.thumbnail
    newImg.alt = product.title
    newH3.textContact = product.title
    newP.textContent = product.price
    //cl product, see if there is an id 
    //add the id of the product to some part of the html 


    newLi.append(newImg, newH3, newP)
    ul.append(newLi)
    })
   
};


export const renderProductDetails = (product) => {
    const removeProduct = document.getElementById('product-details')
    removeProduct.classList.remove('hidden')

    const newTitle = document.getElementById('product-title')
    newTitle.textContent = product.title

    const newThmbnail = document.getElementById('product-thumbnail')
    newThmbnail.textContent = product.thumbnail

    const newPrice = document.getElementById('product-price')
    newPrice.textContent = product.price

    const newDescription = document.getElementById('product-description')
    newDescription.textContent = product.description
   
};
