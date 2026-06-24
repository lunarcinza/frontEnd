import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaGraduationCap } from "react-icons/fa";
import "../assets/css/global.css";

export default function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);

return (
         <nav className="navbar">

            <div className="navbar-logo">
                <FaGraduationCap />
                <span>EduFoco</span>
            </div>

            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
             <FaBars />
            </button>

            <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
                <li>
                    <NavLink to="/dash">Painel</NavLink>
                </li>
                <li>
                    <NavLink to="/ia">Ia tutor</NavLink>
                </li>
                <li>
                    <NavLink to="/materia">Materia</NavLink>
                </li>
                <li>
                    <NavLink to="/pessoal">Perfil</NavLink>
                </li>
            </ul>

        </nav>
    );

}
