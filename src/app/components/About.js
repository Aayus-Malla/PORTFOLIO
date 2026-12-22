'use client'

import Image from 'next/image';
import { motion } from "motion/react";

export default function About() {
    return(
        <>
        <div className="about-container">
            <motion.div 
            initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
            className="about-content pl-6 md:pl-20">
                <h1 className="about-heading text-black text-sm mt-10" style={{fontFamily: 'Gruppo, sans-serif'}}>Get To Know Me</h1>
                <h2 className="about-subheading text-black mt-1" style={{fontFamily: 'Montserrat, sans-serif'}}>A LITTLE ABOUT ME.</h2>
                <h3 className="about-heading text-black text-sm mt-1" style={{fontFamily: 'Gruppo, sans-serif'}}>The person behind the pixels and code</h3>
            </motion.div>

            <motion.div
            initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}  
            className='for-box mt-5'>
                <div className='text-xs p-2 content opacity-70' style={{fontFamily: 'Montserrat, sans-serif'}}>
                    A CREATIVE DEVELOPER FROM
                </div>
                <p className='text-center text-xl mt-3 opacity-70' style={{fontFamily: 'Montserrat, sans-serif', color: '#72152D'}}>NEPAL</p>
                <p className='text-center mt-2 opacity-70 text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>DESIGN · DEVELOP · CREATE</p>
                <p className='text-center text-xs mt-2 mb-2 opacity-70' style={{fontFamily: 'Montserrat, sans-serif'}}>Frontend Development — Interactive Experiences — Creative Technology</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-10 mb-2 px-6 md:px-20">
                {/* Left Column - 6 columns */}
                <motion.div
                initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                className="md:col-span-6 about-image relative aspect-square w-full max-w-[400px] overflow-hidden rounded-lg shadow-lg">
                    <Image
                    src="/love1.webp"
                    alt="Profile Picture"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                    loading='eager'
                    />
                </motion.div>

                {/* Right Column - 6 columns */}
                <motion.div
                initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                className="md:col-span-6 self-center">

                    <h1 className ='for-border opacity-90' style={{fontFamily: 'Montserrat, sans-serif'}}>More Than Just Code</h1>

                    <h2 className ='mt-6 text-xl opacity-80' style={{fontFamily: 'Space Grotesk, sans-serif'}}><span style={{color: '#72152D'}}>Hi,</span> I'm Aayush Bikram Malla.</h2>

                    <p className = 'mt-5 text-sm space-y-2 leading-relaxed [word-spacing:0.30rem]' style={{fontFamily: 'Space Grotesk, sans-serif'}}>I'm a frontend developer passionate about building modern, responsive and visually engaging digital experiences.
                    I enjoy transforming creative ideas into functional websites, combining thoughtful UI design, clean code and meaningful interactions.
                    I believe great digital experiences come from the perfect balance of design, functionality and attention to detail.
                    </p>

                    <p className = 'mt-2 text-sm space-y-4 leading-relaxed [word-spacing:0.25rem]' style={{fontFamily: 'Space Grotesk, sans-serif'}}>Currently, I'm focused on improving my frontend development skills and exploring new technologies to build better web experiences.</p>

                    <div className=''>
                        <motion.a
                        whileHover={{scale: 1.05, y: -2}}
                        whileTap={{scale: 0.9, y: 1}}
                        transition={{type: 'spring', stiffness: 200}}  
                        href="/Aayush Bikram Malla (CV).pdf" download className = 'butonn mt-5 mb-5 inline-flex items-center gap-2 text-sm rounded-4xl px-3 py-2 bg-[#000000] text-white hover:bg-[#72152D] hover:text-white' style={{fontFamily: 'Gruppo, sans-serif', opacity: '85%'}}>Download CV <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                            </svg>
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </div>
        </>
    )
}