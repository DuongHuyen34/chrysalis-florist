import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../hooks/useLanguage";
import { texts } from "../../locales/texts";
import "./LoginPage.css";
import '../../App.css';
import logo from "../../assets/logoCF.png";
import flagsVI from "../../flags/vn.png";
import flagsEN from "../../flags/en.png";

function LoginPage() {
    const navigate = useNavigate();
    const { lang, changeLanguage } = useLanguage();
    const [open, setOpen] = useState(false);

    const t = texts[lang];

    const currentLang = lang === "en" ? { code: "EN", flag: flagsEN } : { code: "VI", flag: flagsVI };
    const otherLang = lang === "en" ? { code: "VI", flag: flagsVI } : { code: "EN", flag: flagsEN };

    return (
        <div className="lg-container">
            <div className="lg-bg"></div>

            <div className="lg-logo">
                <img src={logo} alt="Logo" />
            </div>

            <div className="lg-lang-switch">
                <button className="lg-lang-btn lg-active" onClick={() => setOpen(!open)}>
                    {currentLang.code} <img src={currentLang.flag} alt="Lang" />
                </button>

                {open && (
                    <button
                        className="lg-lang-btn"
                        onClick={() => {
                            changeLanguage(otherLang.code.toLowerCase());
                            setOpen(false);
                        }}
                    >
                        {otherLang.code} <img src={otherLang.flag} alt="Lang" />
                    </button>
                )}
            </div>

            <div className="login-content">
                <h1 className="title-login">{t.login.getStarted}</h1>
                <h2 className="subtitle-login">{t.login.welcome}</h2>
                
                <div className="button-group-login">
                    <button className="btn-login login-primary" onClick={() => navigate("/register")}>
                        {t.login.create}
                    </button>
                    <button className="btn-login login-secondary" onClick={() => navigate("/signin")}>
                        {t.login.signin}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
