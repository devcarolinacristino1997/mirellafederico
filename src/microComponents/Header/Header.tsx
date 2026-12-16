import styles from './Header.module.scss'
import { useRef } from 'react'
import closeIcon from '../../assets/icons/close.svg'

function Header() {
    const menuRef = useRef<HTMLDialogElement>(null)
    const closeMenu = () => { menuRef.current?.close() }
    

    return (
        <header className={styles.header}>
            <h1 className="h1-billa-mount">Mirella e Federico</h1>
            <button
                type="button"
                className={styles.menu}
                aria-haspopup="dialog"
                aria-controls="menu-mobile"
                onClick={() => menuRef.current?.showModal()}
            >
                menù
            </button>
            <dialog
                ref={menuRef}
                id="menu-mobile"
                className={styles.container}
                aria-label="Menu di navigazione"
            >
                <button
                    type="button"
                    className={styles.close}
                    aria-label="Chiudi menu"
                    onClick={closeMenu}
                >
                    <img src={closeIcon} alt="icona chiudi menu" />
                </button>
                <nav aria-label="Navigazione mobile">
                    <ul>
                        <li><a href="#ceremony" onClick={closeMenu}>Cerimonia</a></li>
                        <li><a href="#reception" onClick={closeMenu}>Ricevimento</a></li>
                        <li><a href="#weddinglist" onClick={closeMenu}>Lista nozze</a></li>
                        <li><a href="#rspv" onClick={closeMenu}>Conferma presenza</a></li>
                        <li><a href="#contacts" onClick={closeMenu}>Contatti</a></li>
                    </ul>
                </nav>
            </dialog>
            <nav  aria-label="Navigazione desktop" className={styles.nav}>
                <ul>
                    <li><a href="#ceremony" >Cerimonia</a></li>
                    <li><a href="#reception">Ricevimento</a></li>
                    <li><a href="#weddinglist">Lista nozze</a></li>
                    <li><a href="#rspv">Conferma presenza</a></li>
                    <li><a href="#contacts">Contatti</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;