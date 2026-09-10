"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header(){
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return(
        <header className="w-full fixed flex justify-around items-center z-2 px-6 py-4">
            <Link href="/">
                <h1 className="carnivalee text-white text-4xl">
                    BarberClub
                </h1>
            </Link>

            <button
                type="button"
                className="text-white md:hidden"
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            <nav className={`${menuOpen ? "flex" : "hidden"} absolute top-full left-0 w-full flex-col items-center gap-4 bg-black/90 px-6 py-6 text-white backdrop-blur-md md:static md:flex md:w-auto md:flex-row md:gap-10 md:bg-transparent md:p-0`}>
                <ul className="flex w-full flex-col items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 md:w-auto md:flex-row md:gap-12 md:rounded-full md:py-0">
                    <li className="p-3 md:p-5"><Link href="#home" onClick={closeMenu}>Home</Link></li>
                    <li className="p-3 md:p-5"><Link href="#sobre-nós" onClick={closeMenu}>Sobre nós</Link></li>
                    <li className="p-3 md:p-5"><Link href="#procedimento" onClick={closeMenu}>Procedimentos</Link></li>
                    <li className="p-3 md:p-5"><Link href="#barbeiros" onClick={closeMenu}>Barbeiros</Link></li>
                </ul>
                {/* <Link href="/login" className="flex p-2 px-10 rounded-full border border-white/20 bg-yellow-200/10 shadow-lg backdrop-filter backdrop-blur-md items-center">Login</Link> */}
            </nav>
        </header>
    )
}