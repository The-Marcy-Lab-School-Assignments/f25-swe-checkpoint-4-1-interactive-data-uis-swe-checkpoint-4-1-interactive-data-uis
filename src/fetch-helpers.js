export const fetchData =  (url) => {
    const response = fetch(url)
    const data = response.json()
    return data; 
}


export const getProducts =  () => {
    return fetch('https://dummyjson.com/products')
    .then((response) => { 
    if (!response.ok){
        throw new Error("Something wrong with fetch!")
    }
    return response.json()
    })
    .then((data)=>{
        return data.products
    })
     .catch((err) => {
      return { data: null, error: err };
     });
}

export const getProductById = (id) => {
    return fetch(`https://dummyjson.com/products/${id}`)
    .then((response) => { 
    if (!response.ok){
        throw new Error("Something wrong with fetch!")
    }
    return response.json()
    })
    .then((data)=>{
        return data.products
    })
     .catch((err) => {
      return { data: null, error: err };
     });
};

export const searchProducts = (query) => {

};
