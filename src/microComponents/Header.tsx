function Header() {
    return (
        <header className="header">
            <h1>Mirella & Federico</h1>
            <button className="header__menu-button" aria-label="Menu">
                Menu
            </button>
            <button className="header__menu-close" aria-label="Chiudi menu">
            </button>
            <ul>
                <li><a href="#ceremony">Cerimonia</a></li>
                <li><a href="#reception">Ricevimento</a></li>
                <li><a href="#weddinglist">Lista nozze</a></li>
                <li><a href="#rspv">Rspv</a></li>
                <li><a href="#contacts">Contatti</a></li>
            </ul>
        </header>
    )
}

export default Header;