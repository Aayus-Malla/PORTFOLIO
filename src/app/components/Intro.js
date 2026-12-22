import Image from "next/image";

export default function Intro() {
    return (
        <main className="fixed inset-0 z-[100] h-dvh w-full overflow-hidden bg-[#040200] px-4 flex flex-col items-center justify-center">
            
            <Image
            src="/favicon.png" 
            alt="ABM Logo"
            width={120}           
            height={40}           
            priority             
            className="
                opacity-0 animate-fade-in [animation-delay:1500ms]
                h-11 md:h-[60px] w-auto mb-2
            "/>

            <h1 className="
                opacity-0 animate-fade-in [animation-delay:1800ms]
                bg-gradient-to-r from-[#f5f5f5] to-[#84172c] 
                bg-clip-text text-transparent 
                text-2xl tracking-widest md:text-[40px] 
                md:tracking-[0.2em] uppercase text-center leading-tight
            " style={{ fontFamily: 'Montserrat, sans-serif' }}>
                AAYUSH BIKRAM MALLA
            </h1>

        </main>
    );
}