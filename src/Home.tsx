import { useState } from "react"
import { Link } from "react-router"
import type { Store } from "./models/stores"

function LogIn(props: { 
    setIsLoggedIn: React.Dispatch<boolean> 
}) {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    return (<div>
        <input 
        type="text" 
        placeholder="Username" 
        value={username}
        onChange={e => setUsername(e.currentTarget.value)}
        />
        <input 
        type="email" 
        placeholder="Email" 
        value={email}
        onChange={e => setEmail(e.currentTarget.value)}
        
        />
        <input 
        type="text" 
        placeholder="Password" 
        value={password}
        onChange={e => setPassword(e.currentTarget.value)}
        />

        <button onClick={() => props.setIsLoggedIn(true)}>Submit</button>
    </div>)
}

export function Home() {
    return <div><Stores/></div>
}

function Stores () {
    const stores: Store[] = [
        {
            id: "1",
            name: "Choza mis dos bendiciones",
            tax_doc: "J-12345678-9",
            phone_number: "1234567890",
            address: {
                region: "region",
                city: "city",
                country_code: "VE"
            }
        },
        {
            id: "2",
            name: "Avenida empanada",
            tax_doc: "J-98765432-1",
            phone_number: "0987654321",
            address: {
                region: "region",
                city: "city",
                country_code: "VE"
            }
        },
        {
            id: "3",
            name: "Ferretería la juana",
            tax_doc: "J-55555555-5",
            phone_number: "5555555555",
            address: {
                region: "region",
                city: "city",
                country_code: "VE"
            }
        }
    ]

    return (
        <div>
            { stores.map((e, i) => {
                return <StoreView info={e} key={i} />
            }) }
        </div>
    )
}

function StoreView(p: { info: Store }) {
    const { info } = p
    return (
        <div>
            <img alt="Store image" />
            <div>
                <Link to={"/stores/" + info.id}>{info.name}</Link>
                <p>Contact: {info.phone_number}</p>
            </div>
            <div>
                <p><strong>Location:</strong> {info.address.region}, {info.address.city}</p>
            </div>
        </div>
    )
}

export default function HomeLayout() {
    const [ isLoggedIn, setIsLoggedIn ] = useState(false)

    return isLoggedIn ? <Home /> : 
    <LogIn setIsLoggedIn={setIsLoggedIn} />
        
}