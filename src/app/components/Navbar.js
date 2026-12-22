'use client';

import { useEffect, useRef, useState } from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { motion } from "motion/react";

const navigation = [
  { name: 'HOME', id: 'home', href: '#home' },
  { name: 'WORK', id: 'work', href: '#work' },
  { name: 'ABOUT', id: 'about', href: '#about' },
  { name: 'CONTACT', id: 'contact', href: '#contact' },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Navbar() {
  return (
    <Disclosure>
      {({ open, close }) => <NavbarContent open={open} close={close} />}
    </Disclosure>
  );
}

function NavbarContent({ open, close }) {
  const navbarRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Detect scroll position for navbar background + active section highlight
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const offset = 120; 
      let current = 'home';

      for (const item of navigation) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = item.id;
          }
        }
      }

      // Highlight CONTACT if scrolled all the way to the bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) {
        const contactEl = document.getElementById('contact');
        if (contactEl) current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event) {
      if (!navbarRef.current?.contains(event.target)) {
        close();
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    return () => document.removeEventListener('pointerdown', handleOutsideClick);
  }, [open, close]);

  // Smooth scroll to section & close mobile menu if open
  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveSection(id);

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', `#${id}`);
      } else if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

    if (open) {
      close();
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      ref={navbarRef}
      className={classNames(
        "site-navbar love-edit container mx-auto mt-1 overflow-hidden awesome-nav relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px",
        scrolled || open
          ? 'bg-[linear-gradient(to_right,#F3E8D3_0%,#F3E8D3_60%,#72152D_100%)] rounded-md'
          : ''
      )}
    >
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">
            <div className="relative flex h-16 items-center justify-between overflow-hidden">
                <div className="absolute inset-y-0 right-0 flex items-center sm:hidden">
                    {/* Mobile menu button */}
                    <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-black hover:bg-white/5">
                        <span className="absolute -inset-0.5" />
                        <span className="sr-only">Open main menu</span>
                        <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                        <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
                    </DisclosureButton>
                </div>

                {/* Desktop navbar view */}
                <div className="flex flex-1 items-center justify-start">
                    <a
                    href="#home"
                    onClick={(e) => handleNavClick(e, 'home')}
                    className="flex shrink-0 items-center py-2"
                    >
                    <img
                        alt="LOGO"
                        src="/news2.png"
                        className="max-h-60 w-auto object-contain"
                    />
                    </a>

                    <div className="hidden sm:absolute sm:inset-0 sm:flex sm:items-center sm:justify-center pointer-events-none">
                        <div className="flex space-x-4 pointer-events-auto" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                            {navigation.map((item) => {
                            const isCurrent = activeSection === item.id;
                            return (
                                <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.id)}
                                aria-current={isCurrent ? 'page' : undefined}
                                className={classNames(
                                    isCurrent ? 'text-black' : 'text-black/75 hover:text-[#72152D]',
                                    'group px-3 py-2 text-sm font-medium tracking-wide transition-colors cursor-pointer'
                                )}
                                >
                                <span
                                    className={classNames(
                                    'pb-1 border-b-2 transition-colors',
                                    isCurrent
                                        ? 'border-[#72152D]'
                                        : 'border-transparent group-hover:border-[#72152D]/50'
                                    )}
                                >
                                    {item.name}
                                </span>
                                </a>
                            );
                            })}
                        </div>
                    </div>
                </div>

                <div className="hidden sm:block buton1 px-4">
                    <motion.button
                    type="button"
                    onClick={(e) => handleNavClick(e, 'contact')}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.9, y: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="buton flex items-center gap-2 text-sm rounded-4xl px-3 py-2 bg-[#111111] text-white hover:bg-[#F0EBE3] hover:text-black cursor-pointer"
                    style={{ fontFamily: 'Gruppo, sans-serif', opacity: '85%' }}
                    >
                    Let's Talk
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4 animate-bounce text-[#72152D]"
                        style={{ animationDuration: '2s' }}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                    </motion.button>
                </div>
            </div>
        </div>

        {/* Mobile view navbar */}
        <DisclosurePanel className="sm:hidden relative z-10">
            <div className="space-y-1 px-2 pt-2 pb-3" style={{ fontFamily: 'Gruppo, sans-serif' }}>
            {navigation.map((item) => {
                const isCurrent = activeSection === item.id;
                return (
                <DisclosureButton
                    key={item.name}
                    as="a"
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={classNames(
                    isCurrent ? 'bg-[#72152D] text-white' : 'text-black hover:bg-black/5 hover:text-black',
                    'block rounded-md px-3 py-2 text-sm font-medium'
                    )}
                >
                    {item.name}
                </DisclosureButton>
                );
            })}
                <div className="buton1 mt-3">
                    <motion.button
                    type="button"
                    onClick={(e) => handleNavClick(e, 'contact')}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.9, y: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="flex items-center gap-2 text-md mx-3 text-black hover:text-[#72152D] cursor-pointer border-t border-[#72152D]"
                    style={{ fontFamily: 'Gruppo, sans-serif', opacity: '85%' }}
                    >
                    Let's Talk
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-4 animate-bounce"
                        style={{ animationDuration: '2s' }}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                    </motion.button>
                </div>
            </div>
        </DisclosurePanel>
    </motion.nav>
  );
}