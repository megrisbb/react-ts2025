import React, {FC} from 'react';


export interface IProductProps {
    id: number,
    title: string,
    description: string,
    category?: string,
    price?: number,
    discountPercentage?: number,
    rating?: number,
    stock?: number,
    tags?: string[],
    brand?: string,
    images?: string[]
}

const Product:FC<IProductProps> = ({id,
                                       title,
                                       description,
                                       category,
                                       price,
                                       discountPercentage,
                                       rating,
                                       stock,
                                       tags,
                                       brand,
                                   images}) => {


    return (
        <div>
            <div>{id}</div>
            <div>{title}</div>
            <div>{description}</div>
            {images && <img src={images[0]} alt={title}/>}
        </div>
    );
};

export default Product;