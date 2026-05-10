import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import './Navbar.css';

const Navbar = () => {
    const { i18n, t } = useTranslation();
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleLanguage = (e) => {
        e.preventDefault();
        const newLang = i18n.language === "en" ? "ar" : "en";
        i18n.changeLanguage(newLang);
        localStorage.setItem("lang", newLang);
        document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
    };

    const handleNavClick = () => setMenuOpen(false);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [menuOpen]);

    return (
        <>
        <header>
            <div className="container">
                {/* Logo */}
                <div className="logo-brand">
                    <NavLink to="/" onClick={handleNavClick}>
                        <img src="/images/Logo-05.svg" alt={t("nbs_logo_alt")} />
                    </NavLink>
                </div>

                {/* Desktop Navigation */}
                <nav>
                    <ul>
                        <li><NavLink to="/">{t("home")}</NavLink></li>
                        <li><NavLink to="/about">{t("about")}</NavLink></li>
                        <li><NavLink to="/services">{t("services")}</NavLink></li>
                        <li><NavLink to="/careers">{t("careers")}</NavLink></li>
                        <li><NavLink to="/news">{t("news")}</NavLink></li>
                        <li><NavLink to="/contact">{t("contact")}</NavLink></li>
                    </ul>
                </nav>

                {/* Desktop CTA */}
                <div className="cta-button">
                    <Link to="/contact" className="nav-button">{t("book_call")}</Link>
                </div>

                {/* Desktop Language Toggle */}
                <div className="language-selector">
                    <a href="#" className="language-link" onClick={toggleLanguage}>
                        <i className="fa-solid fa-earth-americas"></i>
                    </a>
                </div>

                {/* Hamburger (mobile only) */}
                <button
                    className={`nav-hamburger${menuOpen ? " open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>

        {/* Mobile Drawer */}
        <div className={`nav-drawer${menuOpen ? " open" : ""}`} role="dialog" aria-modal="true">
            <ul>
                <li><NavLink to="/" onClick={handleNavClick}>{t("home")}</NavLink></li>
                <li><NavLink to="/about" onClick={handleNavClick}>{t("about")}</NavLink></li>
                <li><NavLink to="/services" onClick={handleNavClick}>{t("services")}</NavLink></li>
                <li><NavLink to="/careers" onClick={handleNavClick}>{t("careers")}</NavLink></li>
                <li><NavLink to="/news" onClick={handleNavClick}>{t("news")}</NavLink></li>
                <li><NavLink to="/contact" onClick={handleNavClick}>{t("contact")}</NavLink></li>
            </ul>
            <div className="drawer-cta">
                <Link to="/contact" className="nav-button" onClick={handleNavClick}>
                    {t("book_call")}
                </Link>
            </div>
            <div className="language-selector" style={{ marginTop: "20px" }}>
                <a href="#" className="language-link" onClick={(e) => { toggleLanguage(e); handleNavClick(); }}>
                    <i className="fa-solid fa-earth-americas"></i>
                </a>
            </div>
        </div>
        </>
    );
};

export default Navbar;