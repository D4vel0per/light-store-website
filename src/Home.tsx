import { useState } from "react"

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
    return <div>You are logged in!</div>
}

export default function HomeLayout() {
    const [ isLoggedIn, setIsLoggedIn ] = useState(false)

    return isLoggedIn ? <Home /> : 
    <LogIn setIsLoggedIn={setIsLoggedIn} />
        
}