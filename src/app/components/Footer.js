'use client'

import {motion} from "motion/react";

export default function Footer() {
    return(
        <>
        <motion.div
        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}  
        className='footer-container p-5 mt-10 cursor-pointer' style={{fontFamily: 'Montserrat, sans-serif'}}>
            <div className="footer-content flex flex-wrap gap-5 items-center justify-between border-b border-[#72152D]/50 pb-2" style={{fontFamily: 'Montserrat, sans-serif'}}>
                <motion.h1 
                initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.5, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                className="text-7xl" style={{color: '#72152D'}}>AAYUSH.</motion.h1>

                <h2 className="text-xs">FRONTEND DEVELOPER</h2>
            </div>
            
            <div className='mt-5 flex items-center justify-between uppercase'>
                <p className='text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>Navigation</p>
                <p className='text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>Explore</p>
            </div>

            <div className='mt-5 flex items-center justify-between'>
                
                <a href='#home' className='text-sm hover:text-[#72152D]' style={{fontFamily: 'Orbitron, sans-serif'}}>HOME
                </a>

                <a href="#home" className='animate-bounce flex items-center gap-1 text-sm hover:text-[#72152D]' style={{fontFamily: 'Orbitron, sans-serif', animationDuration: '2s'}}>Back to Top <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 text-[#000000]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75 12 3m0 0 3.75 3.75M12 3v18" />
                </svg>
                </a>

            </div>

            <div className='mt-5 flex items-center justify-between'>
                <a href="#work" className='text-sm hover:text-[#72152D]' style={{fontFamily: 'Orbitron, sans-serif'}}>WORK</a>
            </div>

            <div className='mt-5 flex items-center justify-between'>
                <a href="#about" className='text-sm hover:text-[#72152D]' style={{fontFamily: 'Orbitron, sans-serif'}}>ABOUT</a>
            </div>

            <div className='mt-5'>
                <a href="#contact" className='text-sm hover:text-[#72152D]' style={{fontFamily: 'Orbitron, sans-serif'}}>CONTACT</a>
            </div>

            <div className='mt-5 flex items-center justify-between border-t border-[#72152D]/50 pt-2'>
                <p className='text-xs' style={{fontFamily: 'Montserrat, sans-serif', color: '#72152D'}}>© 2027 Aayush Bikram Malla</p>
                <p className='text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>MADE IN NEPAL</p>
            </div>

            <div className='mt-5 flex items-center justify-center opacity-60'>
                <p className='text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>DESIGNED & DEVELOPED WITH CARE.</p>
            </div>
        </motion.div>
        </>
    )
}