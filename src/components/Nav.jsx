import { useState } from "react";
import uzFlag from "../assets/images/Uzbekistan-flag.webp";
import ruFlag from "../assets/images/russia.png";
import searchIcon from "../assets/images/search.svg";
const Nav = () => {
    const [active, setActive] = useState(true)
    const changeLang = () => {
        setActive(!active)
    }
    return (
        <nav className="nav">
            <div className="nav_lang">
                <button className={`nav_lang_btn ${active && 'active'} `} onClick={() => changeLang()} >
                    Uz
                    <img src={uzFlag} alt="" />
                </button>
                <button className={`nav_lang_btn ${!active && 'active'} `} onClick={() => changeLang()}>
                    Ru
                    <img src={ruFlag} alt="" />
                </button>
            </div>
            <h2 className="nav_title">Eslatmalar</h2>
            <button className="nav_search">
                <img src={searchIcon} alt="" />
            </button>
        </nav>
    )
}

export default Nav