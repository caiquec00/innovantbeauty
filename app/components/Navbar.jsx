'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src="/logo-dark.png" alt="Logo" className="h-20 w-auto" /> {/* Aumentado para h-20 */}
          <span className="text-xl font-bold text-pink-600">Innovant Beauty</span>
        </div>

        {/* Menu Desktop */}
        <nav className="hidden md:flex space-x-8">
          <Link href="/">Home</Link>
          <Link href="#about">Sobre</Link>
          <Link href="#services">Serviços</Link>
          <Link href="#contact">Contato</Link>
          <Link href="#contact">Fale Conosco</Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center text-pink-600"
          onClick={toggleMenu}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col space-y-4 p-4">
            <li><Link href="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link href="#about" onClick={() => setIsOpen(false)}>Sobre</Link></li>
            <li><Link href="#services" onClick={() => setIsOpen(false)}>Serviços</Link></li>
            <li><Link href="#contact" onClick={() => setIsOpen(false)}>Contato</Link></li>
            <li><Link href="#contact" onClick={() => setIsOpen(false)}>Fale Conosco</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}