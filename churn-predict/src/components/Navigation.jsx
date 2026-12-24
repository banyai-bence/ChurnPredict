import { NavLink } from "react-router-dom";
import "./navigation.css"
export default function Navigation() {
    return (
        <header>
            <nav>
                <ul>
                    <li><NavLink to="/training-data">Tanítóadatok</NavLink></li>
                    <li><NavLink to="/new-data">Új adatok</NavLink></li>
                    <li><NavLink to="/results">Eredmények</NavLink></li>
                    <li><NavLink to="/history">Előzmények</NavLink></li>
                    <li><NavLink to="/how-it-works">Hogyan működik?</NavLink></li>
                    <li><NavLink to="/profile">Profil</NavLink></li>
                    <li><NavLink to="/registration">Regisztráció</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}