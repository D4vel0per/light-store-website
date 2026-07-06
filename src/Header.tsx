import "./Header.css"

import "./index.css"
import { Link } from "react-router"

export default function Header () {
    return (
        <div className="header">
            <Routes />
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

function Routes () {
    return (
        <div className="routesContainer">
            <Route name="products" path="/products"></Route>
            <Route name="sellings" path="/sellings"></Route>
            <Route name="billings" path="/billings"></Route>
        </div>
        
    )
}

function Route(p: { name: string, path: string }) {
    const { name, path } = p
    return <Link to={path} className="route-button">{name}</Link>
}