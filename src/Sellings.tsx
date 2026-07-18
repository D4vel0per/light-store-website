import { Link, Outlet, useLoaderData } from "react-router"
import type { Selling } from "./models/sellings"

export function SellingsLayout () {
    return <div>
        <h1>Sellings!</h1>
        <Outlet />
    </div>
}


export function SellingList () {
    let sellings = useLoaderData<Selling[]>();
    console.log(sellings)

    return (
        <div>
            
            <div>
                {sellings.map((selling, index) => {

                    return <SellingCard key={index} selling={selling} />
                })}
            </div>
        </div>
    )
}

function SellingCard({selling, isMain}: { selling: Selling, isMain?: boolean }) {
    return (
        <div>
            {
                isMain ? <h1>{selling.total} {selling.currency}</h1>
                : <Link to={`/sellings/${selling.id}`}>{selling.description}</Link>
            }
            <p>Price per unit: {selling.product.price_per_unit}</p>
            <p>Quantity: {selling.product.quantity}</p>
        </div>
    )
}

export function SellingUniqueLayout() {
    const selling = useLoaderData<Selling|null>();

    return selling ? <div>
        <SellingCard selling={selling} isMain={true} />
    </div> : <div>Venta no encontrada</div>
}