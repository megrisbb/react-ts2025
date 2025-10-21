const getAllProducts = () => {
    return fetch('https://dummyjson.com/products')
        .then(value => value.json())
}

export default getAllProducts