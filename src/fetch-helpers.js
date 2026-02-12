export const getProducts = () => {
    return fetch('https://dummyjson.com/products')
        .then((response) => {
            if (!response.ok) {
                throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
            }

            return response.json();
        })
        .then((data) => {
            const products = data.products;

            return { data: products, error: null };
        })
        .catch((error) => {
            return { data: null, error };
        });
};

export const getProductById = (id) => {
    return fetch(`https://dummyjson.com/products/${id}`)
        .then((response) => {
            if (!response.ok) {
                throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
            }

            return response.json();
        })
        .then((data) => {
            const product = data;

            return { data: product, error: null };
        })
        .catch((error) => {
            return { data: null, error };
        });
};

export const searchProducts = async (query) => {
    try {
        const response = await fetch(`https://dummyjson.com/products/search?q=${query}`);

        if (!response.ok) {
            if (!response.ok) {
                throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
            }
        }

        const products = await response.json();

        return { data: products, error: null };
    }
    catch (error) {
        return { data: null, error };
    }
};
