import Header from "@/components/Header"
import Servicos from "@/components/Servicos";
import Footer from "@/components/Footer"

import SocialLinks from "@/components/SocialLinks"; 
import ImageCarousel from "@/components/ImageCarousel";
import cortando from "../../public/barbearia_cortando.jpg";
import salao from "../../public/barbearia_salao.jpg";
import dentro from "../../public/barbearia_dentro.jpg";



import { FiCalendar, FiClock  } from "react-icons/fi";
import { MdKeyboardDoubleArrowDown, MdLocationPin } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";

import Link from "next/link";


export default function Home() {
  const contactInfo = [
    { icon: BsFillTelephoneFill, text: '11 99999-9999' },
    { icon: MdLocationPin, text: 'Av. Paulista, 123' },
    { icon: FiClock, text: '9:00 - 16:00' },
  ];

  const aboutImages = [
    { src: cortando, alt: 'Foto de um homem cortando o cabelo na Barbearia' },
    { src: salao, alt: 'Foto da fachada da Barbearia' },
    { src: dentro, alt: 'Foto de dentro da Barbearia' },
  ];

  return (
    <div className="min-h-screen">
      <main>
        <Header/>
        
        <section id="home" className="flex flex-col h-dvh text-white bg-[url('/barbearia_salao_back.jpg')] bg-cover bg-center rounded-b-2xl">
          <div className="flex flex-col items-center justify-center flex-grow p-4">
            <h2 className="text-xl sm:text-2xl mb-[-20px] sm:mb-[-30px]">Barbearia</h2>
            <h1 className="carnivalee text-7xl sm:text-[10rem] text-center">BarberClub</h1>
            <Link href="/" className="flex p-5 px-10 mt-4 rounded-full gap-2 border border-white/20 bg-white/10 shadow-lg backdrop-filter backdrop-blur-md items-center hover:text-yellow-400 transition-colors duration-300 text-sm sm:text-base">
              <FiCalendar className="size-4 sm:size-5"/>Agende seu horário
            </Link>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center w-full h-auto md:h-20 bg-black/50 md:bg-transparent p-4 md:p-0">
            <div className="flex flex-col sm:flex-row w-full md:w-[35%] items-center justify-evenly text-sm md:text-base gap-2 mb-4 md:mb-0">
              {contactInfo.map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-1">
                  <Icon className="text-[#D2A537] size-5"/>
                  <p>{text}</p>
                </span>
              ))}
            </div>
            
            <div className="w-full md:w-[30%] flex flex-col items-center justify-center gap-1 animate-arrow-bounce">
              <p className="text-sm">Veja mais</p>
              <MdKeyboardDoubleArrowDown/>
            </div>
            
            <div className="w-full md:w-[35%] hidden md:block"></div>    
          </div>
        </section>
        
        <section id="sobre-nós" className="w-full h-auto md:h-[75dvh] bg-[#111111] text-white flex flex-col md:flex-row justify-evenly items-center p-8 md:p-16">

          <div className="flex w-full md:w-[40%] flex-col gap-5 md:gap-10 mb-8 md:mb-0">
            <h1 className="text-3xl md:text-4xl font-bold text-center md:text-left">Sobre nós</h1>
            <p className="text-sm md:text-base text-justify">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer volutpat magna ut orci maximus, ut egestas dolor fermentum. Sed non imperdiet velit, et pulvinar odio. Donec vel orci venenatis, efficitur tortor eu, maximus leo. Proin faucibus mauris odio, sed volutpat dolor viverra eu. Aliquam ac nulla quis sem ultricies tempor quis in diam. Nunc et purus massa. Aenean felis nunc, maximus at lacus eu, gravida suscipit lectus. Nulla id ante velit. Aenean a ligula quis risus sagittis gravida. Proin et velit mi.</p>

            <SocialLinks className="justify-center md:justify-start" />
          </div>
          
          <div className="w-full md:w-[50%] flex justify-center">
            <ImageCarousel images={aboutImages} />
          </div>
        </section>
        
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="bg-[#D4D4D4]"><path fill="#111111" fillOpacity="1" d="M0,64L120,80C240,96,480,128,720,128C960,128,1200,96,1320,80L1440,64L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z"></path> </svg>
        
        <Servicos/>
        
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="bg-[#D4D4D4]"><path fill="#111111" fillOpacity="1" d="M0,64L120,80C240,96,480,128,720,128C960,128,1200,96,1320,80L1440,64L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"></path></svg>
        
        <section id="barbeiros" className="text-white bg-[#111111] h-auto p-16 text-center">
          <h1 className="text-3xl">EM BREVE: BARBEIROS</h1>
        </section>
      </main>
      <Footer/>
    </div>
  );
}