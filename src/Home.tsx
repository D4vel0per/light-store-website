import { useState } from "react"
import { Link } from "react-router"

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

interface StoreInfoType {
    name: string
    description: string
    location: string
    imgBase64: string
    id: string
}

function Stores () {
    const stores: StoreInfoType[] = [
        {
            name: "Choza mis dos bendiciones",
            description: "La choza que hice hace dos años en la avenida 15",
            location: "avenida 15 delicias con avenida universidad",
            imgBase64: "sakdskajbkjancabsinuaicnsaicuba",
            id: "st1"
        },
        {
            name: "Avenida empanada",
            description: "El puestico de empanadas de mi prima",
            location: "avenida 16 la guajira, antes de bomba caribe",
            imgBase64: "sakdskajbkjancabsinuaicnsaicuba",
            id: "st2"
        },
        {
            name: "Ferretería la juana",
            description: "La ferretería de mi papá",
            location: "Avenida 15 Delicias con calle 72",
            imgBase64: "sakdskajbkjancabsinuaicnsaicuba",
            id: "st3"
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

function StoreView(p: { info: StoreInfoType }) {
    const { info } = p
    return (
        <div>
            <img alt="Store image" />
            <div>
                <Link to={"/stores/" + info.id}>{info.name}</Link>
                <p>{info.description}</p>
            </div>
            <div>
                <p><strong>Location:</strong> {info.location}</p>
            </div>
        </div>
    )
}

export default function HomeLayout() {
    const [ isLoggedIn, setIsLoggedIn ] = useState(false)

    return isLoggedIn ? <Home /> : 
    <LogIn setIsLoggedIn={setIsLoggedIn} />
        
}