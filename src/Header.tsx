import { useState } from "react"
import "./Header.css"

import "./index.css"

export default function Header () {
    return (
        <div className="header">
            <RouterSwitch />
            <SearchBar />
            <Settings />
        </div>
    )
}

function Settings () {
    return (
        <div className="settings-container">
            <ProfileButton />
            <ThemeSelector />
        </div>
    )
}

function ProfileButton () {
    return (
        <div className="profilePicture">

        </div>
    )
}

function SearchBar () {
    return (
        <div className="searchBarContainer">
            <input type="text" placeholder="Buscar"/>
            <button type="button">Submit</button>
        </div>
    )
}

function ThemeSelector () {
    return (
        <div className="profilePicture">

        </div>
    )
}

function RouterSwitch () {
    const [showRoutes, toggleRoutes] = useState<boolean>(false)

    return showRoutes ? <Routes toggleRoutes={toggleRoutes}/> : (
        <div className="switchContainer">
            <button onClick={() => toggleRoutes(true)}>+</button>
        </div>
    )
}

function Routes (props: { toggleRoutes: React.Dispatch<boolean> }) {
    const routes = [
        "products", "sellings", "transactions"
    ]
    return (
        <div className="routesContainer">
            <div className="routes">
                { routes.map((e, i) => <Route name={e} key={i}/>) }
            </div>
            <div className="toggle">
                <button onClick={() => props.toggleRoutes(false)}>-</button>
            </div>
        </div>
        
    )
}

function Route(props: { name: string }) {
    return <button className="route-button">{props.name}</button>
}