import { Link, Outlet, useLoaderData } from "react-router";
import type { Billing } from "./models/billings";

export function BillingsLayout () {
    return <div>
        <h1>Billings!</h1>
        <Outlet />
    </div>
}

export function BillingList () {
    let billings = useLoaderData<Billing[]>();
    console.log(billings)

    return (
        <div>
            
            <div>
                {billings.map((billing, index) => {

                    return <BillingCard key={index} billing={billing} />
                })}
            </div>
        </div>
    )
}

function BillingCard({billing}: { billing: Billing}) {
    return (
        <div>
            <Link to={`/billings/${billing.id}`}>{billing.description}</Link>
            { billing.product && (<>
                <p>Total: {billing.total} {billing.currency}</p>
            </>)
            }
        </div>
    )
}

export function BillingUniqueLayout() {
    const billing = useLoaderData<Billing|null>();

    return billing ? (
        <div>
            <h1>{billing.description}</h1>
            <p>Total: {billing.total} {billing.currency}</p>

            { billing.product && (<>
                <p>Price per unit: {billing.product.price_per_unit}</p>
                <p>Quantity: {billing.product.quantity}</p>
            </>)
            }
            <p>Date: {billing.created_at}</p>
        </div>
    ) : <div>Venta no encontrada</div>
}