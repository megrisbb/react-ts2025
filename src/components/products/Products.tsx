import React, {useEffect, useState} from 'react';
import Product, {IProductProps} from "../product/Product";


const Products = () => {
    const [products, setProducts] = useState<IProductProps[]>([])

    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then(value => value.json())
            .then(data => setProducts(data.products))
            // .then(data => console.log(data.products))
    }, [])
    return (
        <div>
            {products.map((product) => (<Product key={product.id}
                                                                        id={product.id}
                                                                        title={product.title}
                                                                         description={product.description}
                                                                            images={product.images}
            />))}
        </div>
    );
};

export default Products;