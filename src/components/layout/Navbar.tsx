import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Code2, ArrowUpRight } from "lucide-react";

import "../../styles/navbar.css";

const navigation = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Education", path: "/education" },
    { name: "Experience", path: "/experience" },
    { name: "Skills", path: "/skills" },
    { name: "Research", path: "/research" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="navbar-wrapper">
            <nav className="navbar">

                <NavLink
                    to="/"
                    className="navbar-logo"
                    onClick={() => setMenuOpen(false)}
                >
                    SJ<span>.</span>
                </NavLink>

                <div className="navbar-links">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </div>

                <div className="navbar-actions">
                    <a
                        href="https://github.com/sahiljain9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="github-button"
                        aria-label="GitHub profile"
                    >
                        <Code2 size={19} />
                    </a>

                    <NavLink to="/contact" className="contact-button">
                        Let's Talk
                        <ArrowUpRight size={15} />
                    </NavLink>
                </div>

                <button
                    className="mobile-menu-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                >
                    {menuOpen ? <X /> : <Menu />}
                </button>

                {menuOpen && (
                    <div
                        className="mobile-navigation"
                        id="mobile-navigation"
                    >
                        {navigation.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.name}
                            </NavLink>
                        ))}

                        <NavLink
                            to="/contact"
                            onClick={() => setMenuOpen(false)}
                        >
                            Let's Talk
                        </NavLink>
                    </div>
                )}

            </nav>
        </header>
    );
}