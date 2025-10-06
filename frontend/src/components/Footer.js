import { BsFillTelephoneFill } from "react-icons/bs";
import { FiClock  } from "react-icons/fi";
import { MdLocationPin } from "react-icons/md";

import Link from "next/link"
import SocialLinks from "./SocialLinks";

// Dados de navegação e contato para limpar o JSX
const navLinks = ["Home", "Sobre nós", "Procedimento", "Barbeiros"];
const contactInfo = [
    { icon: BsFillTelephoneFill, text: '11 99999-9999' },
    { icon: MdLocationPin, text: 'Av. Paulista, 123' },
    { icon: FiClock, text: '9:00 - 16:00' },
];

export default function Footer(){
    return(
        <footer className="flex flex-col items-center w-full bg-[#111111] text-white border-t border-gray-700 py-10 px-4 md:px-10">
            
            <div className="w-full flex flex-col md:flex-row justify-around items-center gap-8 md:gap-0 pb-8">
                
                <div className="flex flex-col items-center gap-5">
                    <h1 className="carnivalee text-4xl">BarberClub</h1>
                    <SocialLinks className="justify-center md:justify-start" />
                </div>
                
                <div className="flex flex-col items-center md:items-start gap-8 w-full md:w-auto">
                    <nav className="text-white w-full">
                        <ul className="flex flex-wrap justify-center gap-x-6 md:gap-x-8 text-sm md:text-base">
                            {navLinks.map((text, index) => (
                                <li key={index} className="py-2 md:py-0">
                                    <Link href={`#${text.toLowerCase().replace(' ', '-')}`} className="hover:text-[#D2A537] transition-colors duration-300">{text}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-8 w-full">
                        {contactInfo.map(({ icon: Icon, text }) => (
                            <span key={text} className="flex items-center gap-2 text-sm md:text-base whitespace-nowrap">
                                <Icon className="text-[#D2A537] size-5"/>
                                <p>{text}</p>
                            </span>
                        ))}
                    </div>
                </div>  
            </div>
            
            <div className="w-full text-center pt-6 mt-4">
                <p className=" text-gray-400">© 2025 Barbearia Club. Todos os direitos reservados.</p>
            </div>
        </footer>
    )
}