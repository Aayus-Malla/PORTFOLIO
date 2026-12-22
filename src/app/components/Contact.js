'use client'

import { motion } from "motion/react";

export default function Contact() {

    //For-Email
    const email = "mallaaayush12@gmail.com";
    const subject = "Let's Discuss a Project";
    const message = `Hi Aayush, I'd like to discuss a project or opportunity with you. Looking forward to hearing from you.`;

    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    message
    )}`;

    return(
        <>

        <motion.p 
        initial={{ opacity: 0, x: -100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
        className='text-xs mt-10 ml-6 mb-5 bottom-line md:ml-20' style={{fontFamily: 'Montserrat, sans-serif'}}>GET IN TOUCH WITH ME</motion.p>

        <motion.div
        initial={{ opacity: 0, x: 100 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
        className="contact-container mb-5">

            <div className="contact-heading flex justify-end items-center mt-3">
                <p className='text-xs for-box1 p-1 mr-4 bg-[#166534] text-white/70 animate-bounce' style={{fontFamily: 'Montserrat, sansserif', animationDuration: '2s'}}>AVAILABLE FOR OPPORTUNITIES</p>
            </div>

            <div className="contact-content ml-4 mr-4 mt-10">
                <h1 className='text-lg' style={{fontFamily: 'Montserrat, sans-serif'}}>Have a project in mind?</h1>
                <h2 className='text-base mt-2 opacity-70' style={{fontFamily: 'Montserrat, sans-serif'}}>Let's make it happen.</h2>
                <p className='text-sm mt-2 opacity-80' style={{fontFamily: 'Montserrat, sans-serif'}}>I'm always interested in discussing creative projects, opportunities, and ideas. Feel free to reach out.</p>

                <div className='for-boxy mt-5 mb-3 mr-4 p-2'>
                    <p className='text-sm' style={{fontFamily: 'Montserrat, sans-serif'}}>EMAIL ME AT</p>

                    <p className='mt-2 flex items-center justify-between text-sm' style={{fontFamily: 'Montserrat, sans-serif'}}>mallaaayush12@gmail.com <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce text-[#000000]" style={{ animationDuration: '2s' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg></p>
                </div>

                <div className='For buttons mt-5 flex flex-wrap gap-1 mb-2'>

                    <motion.a
                    href={gmailLink}
                    target="_blank"
                    rel="noopener noreferrer" 
                    whileHover={{scale: 1.05, y: -2}}
                    whileTap={{scale: 0.9, y: 1}}
                    transition={{type: 'spring', stiffness: 200}} 
                    className = 'buton mb-2 px-4 py-2 rounded-4xl bg-[#72152D] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>E-mail Me <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce" style={{ animationDuration: '2s' }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                    </motion.a>

                    <motion.a
                    href="https://www.linkedin.com/in/aayush-bikram-malla?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                    target="_blank" rel="noopener noreferrer"
                    whileHover={{scale: 1.05, y: -2}}
                    whileTap={{scale: 0.9, y: 1}}
                    transition={{type: 'spring', stiffness: 200}} 
                    className = 'buton mb-2 px-4 py-2 rounded-4xl bg-[#72152D] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>LinkedIn <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce" style={{ animationDuration: '2s' }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                    </motion.a>

                    <motion.a
                    href="https://github.com/Aayus-Malla?tab=repositories" 
                    target="_blank" rel="noopener noreferrer"
                    whileHover={{scale: 1.05, y: -2}}
                    whileTap={{scale: 0.9, y: 1}}
                    transition={{type: 'spring', stiffness: 200}} 
                    className = 'buton mb-2 px-4 py-2 rounded-4xl bg-[#72152D] text-white opacity-85 flex items-center gap-2 hover:bg-[#F0EBE3] hover:text-black text-xs' style={{fontFamily: 'Montserrat, sans-serif'}}>GitHub <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 animate-bounce" style={{ animationDuration: '2s' }}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                    </motion.a>
                </div>
            </div>
        </motion.div>
        </>
    )
}