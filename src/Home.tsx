import { useState } from "react"
import { Link, useLoaderData } from "react-router"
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
    const stores = useLoaderData<Store[]>()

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