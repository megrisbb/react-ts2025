import React, {useEffect, useState} from 'react';
import Product, {IProductProps} from "../product/Product";
import getAllProducts from "../../services/productService";


const Products = () => {
    const [products, setProducts] = useState<IProductProps[]>([])

    useEffect(() => {
        getAllProducts()
                .then(({products}) => setProducts(products))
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