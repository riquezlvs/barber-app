import Link from "next/link"

export default function Header(){
    return(
        <header className="w-full h-20 fixed flex justify-around items-center">
            <Link href="/">
                <h1 className="carnivalee text-white text-4xl">
                    BarberClub
                </h1>
            </Link>
            
            <nav className="flex gap-10 text-white">
                <ul className="flex gap-12 rounded-full px-5 border border-white/20 bg-white/10 shadow-lg backdrop-filter backdrop-blur-md">
                    <li className="p-5"><Link href="/">Opção 1</Link></li>
                    <li className="p-5"><Link href="/">Opção 1</Link></li>
                    <li className="p-5"><Link href="/">Opção 1</Link></li>
                    <li className="p-5"><Link href="/">Opção 1</Link></li>
                </ul>
                <button className="p-2 px-10 rounded-full border border-white/20 bg-yellow-200/10 shadow-lg backdrop-filter backdrop-blur-md">Login</button>
            </nav>
        </header>
    )
}