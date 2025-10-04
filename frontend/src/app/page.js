import Header from "@/components/Header"
import { FiCalendar, FiClock  } from "react-icons/fi";
import { MdKeyboardDoubleArrowDown, MdLocationPin } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";


import Link from "next/link";

export default function Home() {
  return (
    <div className="">
      <main>
        <Header/>
        <section className="flex w-full h-dvh bg-[url(../../public/BarberChairBackground.jpg)] bg-cover bg-center rounded-b-xl text-white flex-col">
          <div className="flex w-full items-center justify-center flex-col h-full">
            <h2 className="text-4xl mb-[-50]">Barbearia</h2>
          <h1 className="carnivalee text-[10rem]">BarberClub</h1>
          <Link href="/" className="flex p-5 px-8 rounded-full gap-2 border border-white/20 bg-white/10 shadow-lg backdrop-filter backdrop-blur-md items-center hover:text-yellow-400"><FiCalendar className="size-5"/>Agende seu horário</Link>
          </div>
          <div className="flex flex-row justify-center items-center w-full h-20">
            <div className="flex w-[35%] items-center justify-evenly">
              <span className="flex items-center gap-1"><BsFillTelephoneFill className="text-[#D2A537] size-6"/><p> 11 99999-9999</p></span>
              <span className="flex items-center gap-1"><MdLocationPin className="text-[#D2A537] size-7"/><p>Av. Paulista, 123</p></span>
              <span className="flex items-center gap-1"><FiClock className="text-[#D2A537] size-6"/><p>9:00 - 16:00</p></span>
            </div>
            <div className="w-[30%] flex flex-col items-center justify-center gap-2 animate-arrow-bounce">
              <p>Veja mais</p>
              <MdKeyboardDoubleArrowDown/>
            </div>
            <div className="w-[35%]"></div>    
          </div>
        </section>
        <section className="w-full h-dvh bg-radial-[at_50%_75%]">
        </section>
      </main>
      <footer>
        
      </footer>
    </div>
  );
}
