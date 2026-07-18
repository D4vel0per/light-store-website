import { Link, Outlet, useLoaderData } from 'react-router';
import type { Product } from './models/products';

export function ProductsLayout () {
    return (
    <div>
        <h1>Products!</h1>
        <Outlet />
    </div>
    )
}

export function ProductList () {
    let products = useLoaderData<Product[]>();
    console.log(products)

    return (
        <div>
            
            <div>
                {products.map((product, index) => {

                    return <ProductCard key={index} product={product} />
                })}
            </div>
        </div>
    )
}

function ProductCard({product, isMain}: { product: Product, isMain?: boolean }) {
    return (
        <div>
            {
                isMain ? <h1>{product.name}</h1>
                : <Link to={`/products/${product.id}`}>{product.name}</Link>
            }
            <p>{product.description}</p>
            <p>Brand: {product.brand}</p>
            <p>Quantity: {product.quantity}</p>
        </div>
    )
}

export function ProductUniqueLayout() {
    const product = useLoaderData<Product|null>();

    console.log("ProductUniqueLayout", product);

    return product ? <div>
        <ProductCard product={product} isMain={true} />
    </div> : <div>Producto no encontrado</div>
}