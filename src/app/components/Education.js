'use client'

import {AnimatePresence, motion} from 'motion/react';
import { useEffect, useState } from 'react';

export default function Education(){

    const [activeCertificate, setActiveCertificate] = useState(null);
    const [zoom, setZoom] = useState(1); // 1 = 100% (normal size)

    // Preloads the .webp image in the background so it opens instantly when clicked
    useEffect(() => {
        ['/cert.webp', '/inter.webp'].forEach((src) => {
            const img = new window.Image();
            img.src = src;
        });
    }, []);

    // Zoom controls (min 100%, max 250%)
    const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.5, 2.5));
    const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.5, 1));
    const handleClose = () => {
        setActiveCertificate(null);
        setZoom(1); // reset zoom when closing
    };

    return(
        <>
        <div className="education-container mt-10">

            <motion.div 
            initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
            className='pl-7 md:pl-20'>
                <h1 className="text-sm" style={{fontFamily: 'Montserrat, sans-serif'}}>MY JOURNEY</h1>
                <p className="text-xs opacity-70 mt-2" style={{fontFamily: 'Orbitron, sans-serif'}}>My educational background and journey into frontend development.</p>
            </motion.div>

            <motion.div 
            initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1.7, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
            className="e-header mt-6 p-2">
                <h1 className=' text-xs opacity-70 ' style={{fontFamily: 'Montserrat, sans-serif'}}>MY BACKGROUND</h1>
                    
                <p className="uppercase mt-3 text-[#72152D]" style={{fontFamily: 'Montserrat, sans-serif'}}>The journey so far</p>

                <p className="mt-1 text-xs opacity-80 border-b border-b-[#72152D] pb-4" style={{fontFamily: 'Montserrat, sans-serif'}}>My academic foundation and continuous growth as a frontend developer</p>

                <div className="e-content flex items-start gap-4 mt-5">

                    <div className="">
                     <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0  24 24" fill="none" stroke="currentColor" strokeWidth="1"  strokeLinecap="round" strokeLinejoin="round" className="bg-[#72152D]  w-fit rounded-sm p-1 text-white/50 lucide lucide-graduation-cap  preview-icon"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0  0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path  d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>
                    </div>

                    <div className="flex flex-col" style={{fontFamily: 'Montserrat, sans-serif'}}>  
                     <h1 className="text-[#72152D] text-sm">EDUCATION</h1>
                     <p className="mt-2 text-sm">Bachelor of Computer Applications (BCA)</p>
                     <p className="mt-2 opacity-80 text-xs">Reliance College | Tribhuvan University</p>
                     <p className="mt-2 opacity-80 text-xs">Nepal . 2020-2024</p>
                     <p className="mt-2 opacity-80 text-xs">Studied computer applications, programming fundamentals, software development and related subjects</p>
                    </div>
                </div>

                <div className="e-content flex items-start gap-4 mt-5 mb-2">

                    <div className="">
                     <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="bg-[#72152D]  w-fit rounded-sm p-1 text-white/50 lucide lucide-briefcase-business preview-icon"><path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
                    </div>

                    <div className="flex flex-col" style={{fontFamily: 'Montserrat, sans-serif'}}>  
                     <h1 className="text-[#72152D] text-sm">INTERNSHIP EXPERIENCE</h1>
                     <p className="mt-2 text-sm">Frontend Development Intern</p>
                     <p className="mt-2 opacity-80 text-xs">Surf Pro Pvt.Ltd - Nepal</p>
                     <p className="mt-2 opacity-80 text-xs">3 months duration</p>
                     <p className="mt-2 opacity-80 text-xs">Gained practical experience developing responsive websites, working with React and existing codebases, resolving UI issues and debugging frontend problems with guidance from senior developers.</p>

                     <h2 className='text-sm mt-5 text-[#72152D]'>TECHNOLOGIES</h2>
                     <div className='flex gap-2 text-xs mt-3'>
                        <p className='p-2 bg-[#72152D] text-white/80 rounded-sm cursor-pointer'>HTML</p>
                        <p className='p-2 bg-[#72152D] text-white/80 rounded-sm cursor-pointer'>CSS</p>
                        <p className='p-2 bg-[#72152D] text-white/80 rounded-sm cursor-pointer'>JavaScript</p>
                        <p className='p-2 bg-[#72152D] text-white/80 rounded-sm cursor-pointer'>React</p>
                     </div>

                     <h3 className='text-sm mt-5 text-[#72152D]'>KEY RESPONSIBILITIES</h3>
                     <ul className='text-xs mt-2 list-[circle]'>
                        <li className=''>Building responsive website layouts</li>
                        <li className='mt-2'>Working with existing code</li>
                        <li className='mt-2'>Fixing UI and styling issues</li>
                        <li className='mt-2'>Debugging using browser developer tools</li>
                     </ul>

                     <div className='mt-5 border border-current/20 rounded-sm p-2 w-full max-w-md'>
                        <div className='text-xs'>
                            <p className='text-[#72152D]'>INTERNSHIP CERTIFICATE</p>
                        </div>

                        <motion.button
                        initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut', type: 'spring', stiffness: 200 }} viewport={{ once: false, amount: 0.1 }} 
                        whileHover={{scale: 1.05, y: -2}}
                        whileTap={{scale: 0.9, y: 1}}
                        onClick={() =>
                                    setActiveCertificate({
                                        src: '/inter.webp',
                                        alt: 'Surf Pro Frontend Internship Certificate',
                                    })
                                }
                        className='text-xs p-2 mt-5 bg-[#72152D] text-white/80 rounded-sm flex gap-2 items-center hover:bg-[#000000]'>View Certificate <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4 animate-bounce"
                        style={{ animationDuration: '2s' }}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                        </svg></motion.button>
                     </div>
                    </div>
                </div>

                <div className="e-content flex items-start gap-4 mt-5 mb-2">

                    <div className="">
                     <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="bg-[#72152D]  w-fit rounded-sm p-1 text-white/50 lucide lucide-award preview-icon"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></svg>
                    </div>

                    <div className="flex flex-col" style={{fontFamily: 'Montserrat, sans-serif'}}>  
                     <h1 className="text-[#72152D] text-sm">TRAINING & CERTIFICATION</h1>
                     <p className="mt-2 text-sm">Web Design Training</p>
                     <p className="mt-2 opacity-80 text-xs">Broadway Infosys - Nepal</p>
                     <p className="mt-2 opacity-80 text-xs">A training experience focused on learning web design concepts and practical website development skills</p>

                     <div className='mt-5 border border-current/20 rounded-sm p-2 w-full max-w-md'>
                        <div className='flex justify-between text-xs'>
                            <p className='text-[#72152D]'>CERTIFICATE AVAILABLE</p>
                            <p className='p-2 md:p-1 rounded-sm bg-[#fff]/20 text-green-500'>COMPLETED</p>
                        </div>

                        <motion.button
                        initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut', type: 'spring', stiffness: 200 }} viewport={{ once: false, amount: 0.1 }} 
                        whileHover={{scale: 1.05, y: -2}}
                        whileTap={{scale: 0.9, y: 1}}
                        onClick={() =>
                                    setActiveCertificate({
                                        src: '/cert.webp',
                                        alt: 'Broadway Infosys Web Design Certificate',
                                    })
                                }
                        className='text-xs p-2 mt-5 bg-[#72152D] text-white/80 rounded-sm flex gap-2 items-center hover:bg-[#000000]'>View Certificate <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4 animate-bounce"
                        style={{ animationDuration: '2s' }}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                        </svg></motion.button>
                     </div>
                    </div>
                </div>

                <div className="e-content flex items-start gap-4 mt-5">

                    <div className="">
                     <svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="bg-[#72152D]  w-fit rounded-sm p-1 text-white/50 lucide lucide-code-xml preview-icon"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
                    </div>

                    <div className="flex flex-col" style={{fontFamily: 'Montserrat, sans-serif'}}>  
                     <h1 className="text-[#72152D] text-sm">INDEPENDENT DEVELOPMENT</h1>
                     <p className="mt-2 text-sm">Frontend Developer</p>
                     <p className="mt-2 opacity-80 text-xs">Personal Projects · Independent Learning</p>
                     <p className="mt-2 opacity-80 text-xs">Building responsive websites, developing interactive interfaces and improving frontend development skills through practical projects</p>
                    </div>
                </div>

                <div className="e-content flex items-start gap-4 mt-5 mb-2">

                    <div className="">
                     <svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="bg-[#72152D]  w-fit rounded-sm p-1 text-white/50 lucide lucide-trending-up preview-icon"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>
                    </div>

                    <div className="flex flex-col" style={{fontFamily: 'Montserrat, sans-serif'}}>  
                     <h1 className="text-[#72152D] text-sm">CURRENT LEARNING</h1>
                     <p className="mt-2 text-sm">Growing as a Frontend Developer</p>
                     <p className="mt-2 opacity-80 text-xs">React · Next.js · Motion</p>
                     <p className="mt-2 opacity-80 text-xs">Continuously improving my ability to create polished, responsive and interactive web experiences</p>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* certificate Image popup showing */}
        <AnimatePresence>
            {activeCertificate && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    onClick={handleClose}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-2xl rounded-lg bg-[#111111] p-4 shadow-2xl"
                    >
                        {/* Scrollable container so we can pan around when zoomed in */}
                        <div className="overflow-auto max-h-[75vh] rounded border border-black/10 bg-white/40">
                            <img
                                src={activeCertificate.src}
                                alt={activeCertificate.alt}
                                onClick={() => setZoom(zoom === 1 ? 2 : 1)}
                                style={{ width: `${zoom * 100}%` }}
                                className={`max-w-none h-auto block transition-[width] duration-300 ease-out ${
                                    zoom === 1 ? 'cursor-zoom-in' : 'cursor-zoom-out'
                                }`}
                            />
                        </div>

                        {/* Bottom bar: Zoom buttons on left, Close button on right */}
                        <div className="mt-4 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleZoomOut}
                                    disabled={zoom <= 1}
                                    className="rounded-sm bg-[#72152D]/20 px-3 py-1.5 text-xs text-white hover:bg-[#72152D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                                >
                                    −
                                </button>

                                <span className="text-xs font-medium text-white/60 min-w-[42px] text-center">
                                    {Math.round(zoom * 100)}%
                                </span>

                                <button
                                    type="button"
                                    onClick={handleZoomIn}
                                    disabled={zoom >= 2.5}
                                    className="rounded-sm bg-[#72152D]/50 px-3 py-1.5 text-xs text-white hover:bg-[#72152D] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                                >
                                    +
                                </button>

                                {zoom > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => setZoom(1)}
                                        className="rounded-sm border border-white/5 px-2.5 py-1.5 text-xs text-white hover:bg-[#72152D]/90 cursor-pointer"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>

                            <motion.button
                            initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut', type: 'spring', stiffness: 200 }} viewport={{ once: false, amount: 0.1 }} 
                            whileHover={{scale: 1.05, y: -2}}
                            whileTap={{scale: 0.9, y: 1}}
                                type="button"
                                onClick={handleClose}
                                className="rounded-sm bg-[#72152D] px-5 py-2 text-xs text-white hover:text-black transition-colors hover:bg-[linear-gradient(to_right,#F3E8D3_0%,#F3E8D3_40%,#72152D_100%)] cursor-pointer"
                                style={{ fontFamily: 'Montserrat, sans-serif' }}
                            >
                                Close
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
        </>
    )
}