import Link from "next/link"

export default function Header(){
    return(
        <header className="w-full h-20 fixed flex justify-around items-center z-2">
            <Link href="/">
                <h1 className="carnivalee text-white text-4xl">
                    BarberClub
                </h1>
            </Link>
            
            <nav className="flex gap-10 text-white">
                <ul className="flex gap-12 rounded-full px-5 border border-white/20 bg-white/10 shadow-lg backdrop-filter backdrop-blur-md">
                    <li className="p-5"><Link href="#home">Home</Link></li>
                    <li className="p-5"><Link href="#sobre-nós">Sobre nós</Link></li>
                    <li className="p-5"><Link href="#procedimento">Procedimentos</Link></li>
                    <li className="p-5"><Link href="#barbeiros">Barbeiros</Link></li>
                </ul>
                <Link href="/login" className="flex p-2 px-10 rounded-full border border-white/20 bg-yellow-200/10 shadow-lg backdrop-filter backdrop-blur-md items-center">Login</Link>
            </nav>
        </header>
    )
}