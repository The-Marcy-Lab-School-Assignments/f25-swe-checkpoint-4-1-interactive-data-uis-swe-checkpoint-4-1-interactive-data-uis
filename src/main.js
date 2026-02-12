import { getProducts, getProductById } from "./fetch-helpers.js"
import { renderProducts, renderProductDetails } from "./dom-helpers.js"


    getProducts()
    .then((products)=>{
        if (products.error){
            const errorElement = document.getElementById('error-message')
            errorElement.textContent = products.err.message
        }
            renderProducts(products.data)
})
.catch((error) =>{
    const errorElement = document.getElementById("error-message");
    errorElement.textContent = error.message;
})

const cliked = document.querySelector('#products-list')
cliked.addEventListener(('click'), ()=>{
    const li = event.target.closest('li')
   
})


   

    
 

  
