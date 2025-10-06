import barberTubo from "../../public/BarberTubo.png"
import navalha from "../../public/Navalha.png"

import { FiCalendar } from "react-icons/fi";

import Image from "next/image"
import Link from "next/link";

const menuItems = [
    { service: 'Corte Masculino', price: '40,00', description: 'Corte com acabamento limpo e preciso.' },
    { service: 'Barba', price: '10,00', description: 'Barba feita com navalha e vaporizador de ozônio.' },
    { service: 'Corte + Barba', price: '45,00', description: 'Combo clássico com corte e barba finalizados com cuidado e precisão.' },
    { service: 'Sobrancelha', price: '10,00', description: 'Sobrancelha feita com navalha.' },
    { service: 'Pigmentação (Barba ou Cabelo)', price: '50,00', description: 'Cobertura de fios brancos com pigmentos profissionais.' },
    { service: 'Hidratação (Barba ou Cabelo)', price: '40,00', description: 'Tratamento nutritivo com óleos e cremes.' },
];

export default function Servicos(){
    const imageSizeClasses = "w-full h-full object-contain"; 

    return(
        <section id="procedimento" className="w-full h-auto min-h-screen bg-[#D4D4D4] flex flex-col items-center justify-center py-10 px-4 md:py-20">
            
            <h1 className="carnivalee text-6xl md:text-8xl lg:text-[120px] text-center mb-8 md:mb-12 tracking-widest text-[#111111]">
                Procedimentos
            </h1>
            
            <div className="flex flex-col lg:flex-row w-full h-full max-w-7xl justify-around items-center gap-8 lg:h-[75%]">
                
                <div className="hidden lg:flex w-[25%] justify-center h-full relative">
                    <Image src={barberTubo} alt="Barber Pole" className="w-[25rem] object-contain" sizes="(min-width: 1024px) 25vw, 0" />
                </div>
                
                <div className="w-full lg:w-[50%] max-w-xl p-4 rounded-lg">
                    <ul className="space-y-6">
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <div className="flex justify-between items-end pb-1 border-b-2 border-dashed border-gray-300"> 
                                    <div className="flex-grow flex items-end">
                                        <h2 className="text-base sm:text-lg font-bold">{item.service}</h2>
                                        <span className="flex-grow border-b border-dotted border-gray-500 transform translate-y-[-0.35rem] mx-1"></span>
                                    </div>
                                    <p className="text-base sm:text-lg font-bold ml-4 whitespace-nowrap text-[#111111]">
                                        R$ {item.price}
                                    </p>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-700 mt-1">{item.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="hidden lg:flex w-[25%] h-full items-end justify-center relative">
                    <Image src={navalha} alt="Navalha" className="w-64 h-auto object-contain" sizes="(min-width: 1024px) 25vw, 0" />
                </div>
            </div>
            
            <Link href="/" className=" text-gray-900  flex justify-center mt-10 p-5 px-8 rounded-full gap-2 border border-white/20 bg-white/10 shadow-lg backdrop-filter backdrop-blur-md items-center hover:text-yellow-400 transition-colors duration-300">
                <FiCalendar className="size-5"/><p>Agende seu horário</p>
            </Link> 
        </section>
    )
}