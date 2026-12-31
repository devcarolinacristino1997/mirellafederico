import styles from './Header.module.scss'
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import closeIcon from '../../assets/icons/close.svg'

type MenuStyle = CSSProperties & { '--menu-background'?: string }

function Header() {
    const menuRef = useRef<HTMLDialogElement>(null)
    const headerRef = useRef<HTMLElement>(null)
    const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 20)
    const [sectionBackgroundColor, setSectionBackgroundColor] = useState<string | null>(null)
    const [hasCustomSectionBackground, setHasCustomSectionBackground] = useState(false)
    const [activeSectionId, setActiveSectionId] = useState('')
    const [isMenuClosing, setIsMenuClosing] = useState(false)
    const getLinkState = (sectionId: string) => activeSectionId === sectionId
        ? { className: styles.active, 'aria-current': 'location' as const }
        : {}
    const menuUsesSectionColor = isScrolled && hasCustomSectionBackground && sectionBackgroundColor !== null
    const menuStyle: MenuStyle | undefined = menuUsesSectionColor
        ? { '--menu-background': sectionBackgroundColor }
        : undefined
    const closeMenu = (afterClose?: () => void) => {
        const menu = menuRef.current
        if (!menu?.open) {
            afterClose?.()
            return
        }

        setIsMenuClosing(true)
        const closeDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 150
        window.setTimeout(() => {
            menu.close()
            setIsMenuClosing(false)
            afterClose?.()
        }, closeDelay)
    }
    const navigateToTarget = (target: HTMLElement, href: string, isMobileNavigation: boolean) => {
        window.history.pushState(null, '', href)

        if (isMobileNavigation && target.id === 'contacts') {
            target.scrollIntoView({ behavior: 'smooth' })
            return
        }

        const scrollTarget = isMobileNavigation && (target.id === 'ceremony' || target.id === 'reception')
            ? target.querySelector<HTMLElement>(':scope > div') ?? target
            : target
        const targetScroll = isMobileNavigation
            ? window.scrollY + scrollTarget.getBoundingClientRect().top - (headerRef.current?.getBoundingClientRect().bottom ?? 0) + 1
            : window.scrollY + target.getBoundingClientRect().bottom - window.innerHeight

        window.scrollTo({ top: Math.max(0, targetScroll), behavior: 'smooth' })
    }
    const handleNavigationClick = (event: MouseEvent<HTMLAnchorElement>) => {
        const isModifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

        if (!isModifiedClick && event.currentTarget.hash !== '#contacts') {
            const target = document.getElementById(event.currentTarget.hash.slice(1))

            if (target) {
                event.preventDefault()
                navigateToTarget(target, event.currentTarget.href, false)
            }
        }
    }
    const handleMobileNavigationClick = (event: MouseEvent<HTMLAnchorElement>) => {
        const anchor = event.currentTarget
        const isModifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

        if (isModifiedClick) {
            closeMenu()
            return
        }

        event.preventDefault()
        const targetId = anchor.hash.slice(1)
        const href = anchor.href
        const closeDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500

        window.setTimeout(() => {
            closeMenu(() => {
                const target = document.getElementById(targetId)
                if (target) navigateToTarget(target, href, true)
            })
        }, closeDelay)
    }

    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>('section'))
        const contactsSection = sections.find((candidate) => candidate.id === 'contacts')
        const updateHeaderBackground = () => {
            setIsScrolled(window.scrollY > 20)

            const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0
            const lastHeaderPixelCenter = headerBottom - 0.5
            const contactsRect = contactsSection?.getBoundingClientRect()
            const section = contactsSection && contactsRect
                && contactsRect.top >= -1
                && contactsRect.bottom <= window.innerHeight + 1
                ? contactsSection
                : sections.find((candidate) => {
                    const { top, bottom } = candidate.getBoundingClientRect()
                    return top <= lastHeaderPixelCenter && bottom > lastHeaderPixelCenter
                })
            setActiveSectionId(section?.id ?? '')

            const sectionColor = section
                ? getComputedStyle(section).backgroundColor
                : 'rgba(0, 0, 0, 0)'
            const canvasColor = getComputedStyle(document.documentElement).backgroundColor
            const hasCustomBackground = sectionColor !== 'rgba(0, 0, 0, 0)' && sectionColor !== canvasColor

            setHasCustomSectionBackground(hasCustomBackground)
            setSectionBackgroundColor(hasCustomBackground ? sectionColor : null)
        }

        updateHeaderBackground()
        window.addEventListener('scroll', updateHeaderBackground, { passive: true })
        window.addEventListener('resize', updateHeaderBackground)

        return () => {
            window.removeEventListener('scroll', updateHeaderBackground)
            window.removeEventListener('resize', updateHeaderBackground)
        }
    }, [])

    return (
        <header
            ref={headerRef}
            className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${hasCustomSectionBackground ? styles.lightText : ''}`}
            style={isScrolled && sectionBackgroundColor ? { backgroundColor: sectionBackgroundColor } : undefined}
        >
            <h1 className="h1-billa-mount">Mirella e Federico</h1>
            <button
                type="button"
                className={styles.menu}
                aria-haspopup="dialog"
                aria-controls="menu-mobile"
                onClick={() => {
                    setIsMenuClosing(false)
                    menuRef.current?.showModal()
                }}
            >
                menù
            </button>
            <dialog
                ref={menuRef}
                id="menu-mobile"
                className={`${styles.container} ${menuUsesSectionColor ? styles.lightText : ''} ${isMenuClosing ? styles.closing : ''}`}
                aria-label="Menu di navigazione"
                onCancel={(event) => {
                    event.preventDefault()
                    closeMenu()
                }}
                style={menuStyle}
            >
                <button
                    type="button"
                    className={styles.close}
                    aria-label="Chiudi menu"
                    onClick={() => closeMenu()}
                >
                    <img src={closeIcon} alt="icona chiudi menu" />
                </button>
                <nav aria-label="Navigazione mobile">
                    <ul>
                        <li><a href="#ceremony" {...getLinkState('ceremony')} onClick={handleMobileNavigationClick}>Cerimonia</a></li>
                        <li><a href="#reception" {...getLinkState('reception')} onClick={handleMobileNavigationClick}>Ricevimento</a></li>
                        <li><a href="#weddinglist" {...getLinkState('weddinglist')} onClick={handleMobileNavigationClick}>Lista nozze</a></li>
                        <li><a href="#rspv" {...getLinkState('rspv')} onClick={handleMobileNavigationClick}>Conferma presenza</a></li>
                        <li><a href="#contacts" {...getLinkState('contacts')} onClick={handleMobileNavigationClick}>Contatti</a></li>
                    </ul>
                </nav>
            </dialog>
            <nav  aria-label="Navigazione desktop" className={styles.nav}>
                <ul>
                    <li><a href="#ceremony" {...getLinkState('ceremony')} onClick={handleNavigationClick}>Cerimonia</a></li>
                    <li><a href="#reception" {...getLinkState('reception')} onClick={handleNavigationClick}>Ricevimento</a></li>
                    <li><a href="#weddinglist" {...getLinkState('weddinglist')} onClick={handleNavigationClick}>Lista nozze</a></li>
                    <li><a href="#rspv" {...getLinkState('rspv')} onClick={handleNavigationClick}>Conferma presenza</a></li>
                    <li><a href="#contacts" {...getLinkState('contacts')} onClick={handleNavigationClick}>Contatti</a></li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;