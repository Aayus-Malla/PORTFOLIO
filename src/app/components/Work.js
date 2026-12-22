'use client' 

import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from "motion/react";

export default function Work() {

    const [activeCredentials, setActiveCredentials] = useState(null);

    return(
        <>
        <div className = 'box-container'>
            <motion.div 
            initial={{ opacity: 0, y: -100 }}  whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut'}} viewport={{ once: false, amount: 0.1 }}
            className=''>
                <div className = 'flex justify-center'>
                    <div className = 'scroll-1 mt-5 mb-3 font-medium text-2xl' style={{fontFamily: 'Orbitron, sans-serif'}}>THINGS I've BUILT</div>
                </div>

                <p className = 'text-center font-bold opacity-85' style={{fontFamily: 'Gruppo, sans-serif'}}>A collection of digital experiences, I've designed and developed combining thoughtful UI, modern technologies and interactive details.</p>

                <div className= "projects mt-8 text-center" style={{fontFamily: 'Gruppo, sans-serif'}}>
                    <p className='' style={{color: '#9B2549'}}>[ SELECTED WORKS ]</p>
                </div>
            </motion.div>

            {/* 1st project */}
            <div className="mt-4 md:mt-8 flex justify-center">
                <div className="bor rounded-t-xl rounded-b-3xl">
                    <Image
                    src="/AESO.webp"
                    alt="AESO"
                    width={1200}  
                    height={800}  
                    sizes="(max-width: 768px) 100vw, 1200px"
                    style={{ width: "100%", height: "auto" }}
                    className="image w-full block"
                    loading="eager"
                    />

                    <div className="overlay p-4">

                        <motion.div 
                        initial={{ opacity: 0}} whileInView={{ opacity: 1}} transition={{ duration: 2.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                        className=''>
                            <h1 className="font-medium mt-2 mb-2 text-[#72152D]" style={{fontFamily: 'Orbitron, sans-serif'}}>AESO</h1>

                            <p className = 'mb-2 text-sm' style={{fontFamily: 'Montserrat, sans-serif'}}>Premium Perfume E-commerce</p>

                            <p className = 'mb-2 pb-4 text-xs opacity-70' style={{fontFamily: 'Montserrat, sans-serif'}}>An elegant e-commerce experience designed to showcase premium fragrances through refined visuals, intuitive navigation <br/>and a seamless shopping interface.</p>

                            <div className = 'mt-4 mb-2' style={{fontFamily: 'Montserrat, sans-serif'}}>TECHNOLOGIES</div>
                        </motion.div>

                        <motion.ul 
                        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                        className = 'flex gap-2 pb-4 flex-wrap text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>HTML</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>CSS</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>JavaScript</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>React</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>Next.js</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>BootStrap</li>
                        </motion.ul>

                        <motion.div
                        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                        className = 'flex gap-1'>
                            <motion.a
                            href="https://aeso-perfume.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                            transition={{type: 'spring', stiffness: 200}}  
                            className = 'buton mt-1 mb-2 px-3 py-2 rounded-4xl bg-[#000000] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>Live Preview <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </motion.a>

                            <motion.a
                            href="https://github.com/Aayus-Malla/AESO"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                            transition={{type: 'spring', stiffness: 200}}  
                            className = 'buton mt-1 mb-2 px-3 py-2 rounded-4xl bg-[#000000] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>GitHub <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </motion.a>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* 2nd project */}
            <div className="mt-4 md:mt-8 flex justify-center">
                <div className="bor1 rounded-t-xl rounded-b-3xl">
                    <Image
                    src="/ferrari1.webp"
                    alt="AESO"
                    width={1200}  
                    height={800}  
                    sizes="(max-width: 768px) 100vw, 1200px"
                    style={{ width: "100%", height: "auto" }}
                    className="image1 w-full block"
                    />

                    <div className="overlay p-4">

                        <motion.div 
                        initial={{ opacity: 0}} whileInView={{ opacity: 1}} transition={{ duration: 2.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                        className=''>
                            <h1 className="font-medium mt-2 mb-2 text-[#72152D]" style={{fontFamily: 'Orbitron, sans-serif'}}>FERRARI</h1>

                            <p className = 'mb-2 text-sm' style={{fontFamily: 'Montserrat, sans-serif'}}>Luxury Automotive Experience</p>

                            <p className = 'mb-2 pb-4 text-xs opacity-70' style={{fontFamily: 'Montserrat, sans-serif'}}>An immersive automotive website inspired by Ferrari, showcasing premium design, cinematic visuals and interactive browsing <br/>experiences.</p>

                            <div className = 'mt-4 mb-2' style={{fontFamily: 'Montserrat, sans-serif'}}>TECHNOLOGIES</div>
                        </motion.div>

                        <motion.ul
                        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                        className = 'flex gap-2 pb-4 flex-wrap text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>HTML</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>CSS</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>JavaScript</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>React</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>Next.js</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>BootStrap</li>
                        </motion.ul>

                        <motion.div
                        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                        className = 'flex gap-1'>
                            <motion.a
                            href="https://ferrari-vision.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                            transition={{type: 'spring', stiffness: 200}}  
                            className = 'buton mt-1 mb-2 px-4 py-2 rounded-4xl bg-[#000000] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>Live Preview <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </motion.a>

                            <motion.a
                            href="https://github.com/Aayus-Malla/FERRARI"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                            transition={{type: 'spring', stiffness: 200}}  
                            className = 'buton mt-1 mb-2 px-4 py-2 rounded-4xl bg-[#000000] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>GitHub <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </motion.a>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* 3rd project */}
            <div className="mt-4 md:mt-8 flex justify-center">
                <div className="bor1 rounded-t-xl md:rounded-t-xl md:rounded-3xl">
                    <Image
                    src="/plant.webp"
                    alt="AESO"
                    width={1200}  
                    height={800}  
                    sizes="(max-width: 768px) 100vw, 1200px"
                    style={{ width: "100%", height: "auto" }}
                    className="image1 w-full block"
                    loading="eager"
                    />

                    <div className="overlay p-4">
 
                        <motion.div
                        initial={{ opacity: 0}} whileInView={{ opacity: 1}} transition={{ duration: 2.2, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                        className=''>
                            <h1 className="font-medium mt-2 mb-2 text-[#72152D]" style={{fontFamily: 'Orbitron, sans-serif'}}>VERDANT</h1>

                            <p className = 'mb-2 text-sm' style={{fontFamily: 'Montserrat, sans-serif'}}>Plant-Based E-commerce</p>

                            <p className = 'mb-2 pb-4 text-xs opacity-70' style={{fontFamily: 'Montserrat, sans-serif'}}>An online shopping experience dedicated to plant-based products, combining a clean interface, nature-inspired aesthetics <br/>and seamless product discovery.</p>

                            <div className = 'mt-4 mb-2' style={{fontFamily: 'Montserrat, sans-serif'}}>TECHNOLOGIES</div>
                        </motion.div>

                        <motion.ul 
                        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}  
                        className = 'flex gap-2 pb-4 flex-wrap text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>HTML</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>CSS</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>JavaScript</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>React</li>
                            <li className = 'cursor-pointer p-2 rounded-full bg-[#72152D] text-white'>Vite</li>
                        </motion.ul>

                        <motion.div 
                        initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
                        className = 'flex gap-1 flex-wrap'>
                            <motion.a
                            href="https://plant-based-store.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                            transition={{type: 'spring', stiffness: 200}}  
                            className = 'buton mt-1 mb-2 px-4 py-2 rounded-4xl bg-[#000000] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>Live Preview <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </motion.a>

                            <motion.a
                            href="https://github.com/Aayus-Malla/Plant-Based-Store"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                            transition={{type: 'spring', stiffness: 200}}  
                            className = 'buton mt-1 mb-2 px-4 py-2 rounded-4xl bg-[#000000] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>GitHub <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </motion.a>

                            <motion.button
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                            transition={{type: 'spring', stiffness: 200}}
                            onClick={() =>
                            setActiveCredentials({
                                project: 'VERDANT',
                                login: 'test@example.com',
                                password: 'mintu7476',
                            })
                            }  
                            className = 'buton md:mt-1 mb-2 px-4 py-2 rounded-4xl bg-[#000000] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>Login Credentials <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#72152D]" style={{ animationDuration: '2s' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </motion.button>
                        </motion.div>

                        {/* 2. Small Popup Modal Box */}
                        <AnimatePresence>
                            {activeCredentials && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setActiveCredentials(null)} // closes if user clicks outside the box
                                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
                            >
                                <motion.div
                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                transition={{ duration: 0.25, ease: 'easeOut' }}
                                onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside the box
                                className="w-full max-w-sm rounded-2xl border border-[#72152D]/30 bg-[#111111] p-6 text-[#111111] shadow-2xl"
                                >
                                    {/* Title */}
                                    <h3
                                        className="text-lg font-semibold tracking-wide text-[#72152D]"
                                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                                    >
                                        {activeCredentials.project} — Demo Access
                                    </h3>
                                    <p
                                        className="mt-1 text-xs text-white/70"
                                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                                    >
                                        Use these credentials to test the live preview
                                    </p>

                                    {/* Login & Password Box */}
                                    <div className="mt-4 space-y-3 rounded-xl bg-white/90 p-4 text-sm border border-black/10" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                        <div>
                                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#72152D]">
                                            Login
                                        </span>
                                        <p className="mt-0.5 text-black select-all text-xs" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                            {activeCredentials.login}
                                        </p>
                                        </div>

                                        <div className="border-t border-black/10 pt-3">
                                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#72152D]">
                                            Password
                                        </span>
                                        <p className="mt-0.5 text-black select-all text-xs" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                                            {activeCredentials.password}
                                        </p>
                                        </div>
                                    </div>

                                    {/* Back Button */}
                                    <div className="mt-5 flex justify-end">
                                        <motion.button
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.9, y: 1 }}
                                            transition={{ type: 'spring', stiffness: 200 }}
                                            type="button"
                                            onClick={() => setActiveCredentials(null)}
                                            className="rounded-full bg-[#72152D] px-5 py-2 text-xs text-white hover:text-black transition-colors hover:bg-[linear-gradient(to_right,#F3E8D3_0%,#F3E8D3_40%,#72152D_100%)] cursor-pointer"
                                            style={{ fontFamily: 'Montserrat, sans-serif' }}
                                            >
                                            ← Back
                                        </motion.button>
                                    </div>
                                </motion.div>
                            </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}