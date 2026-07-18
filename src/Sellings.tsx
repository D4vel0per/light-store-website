import { Link, Outlet, useLoaderData } from "react-router"
import type { Selling } from "./models/sellings"
import { getAllSnapshots, getProductInfo } from "./dummy_info";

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

function SellingCard({selling}: { selling: Selling}) {
    return (
        <div>
            <Link to={`/sellings/${selling.id}`}>{selling.description}</Link>
            { selling.product && (<>
                <p>Total: {selling.total} {selling.currency}</p>
            </>)
            }
        </div>
    )
}

const getSnapshotsFromProduct = (productId: string) => {
    const snapshots = getAllSnapshots().filter(snapshot => {
        return snapshot.product_id === productId
    })

    snapshots.sort((a, b) => {
        return a.production_cost - b.production_cost
    })

    return snapshots.pop()
}

export function SellingUniqueLayout() {
    const selling = useLoaderData<Selling|null>();
    const production_cost = getSnapshotsFromProduct(
        selling?.product?.product_id!
    )?.production_cost || 0
    const measurement = getProductInfo(selling?.product?.product_id!)?.measurement

    return selling ? (
        <div>
            <h1>{selling.description}</h1>
            <p>Total: {selling.total} {selling.currency}</p>

            { selling.product && (<>
                <p>Price per unit: {selling.product.price_per_unit}</p>
                <p>Quantity: {selling.product.quantity} {
                    selling.product.quantity > 1 ? measurement?.plural : measurement?.singular
                }</p>
                <p>Current gaining per unit: {
                    selling.product.price_per_unit - production_cost
                } {selling.currency}</p>
            </>)
            }
            <p>Date: {selling.created_at}</p>
        </div>
    ) : <div>Venta no encontrada</div>
}