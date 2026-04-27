'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MenuIcon, XIcon } from '@/lib/icons';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <span className="text-xl font-bold">@companyLogo</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="hover:text-blue-100 transition-colors">
            About us
          </Link>
          <Link href="#benefits" className="hover:text-blue-100 transition-colors">
            Services
          </Link>
          <Link href="#pricing" className="hover:text-blue-100 transition-colors">
            Pricing
          </Link>
          <Link href="#faq" className="hover:text-blue-100 transition-colors">
            Contact us
          </Link>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex gap-4">
          <button
            className="bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-600"
            aria-label="Get started with company registration"
          >
            Get started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 hover:bg-blue-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <XIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-700 px-6 py-4 space-y-4">
          <Link
            href="#features"
            className="block hover:text-blue-100 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            About us
          </Link>
          <Link
            href="#benefits"
            className="block hover:text-blue-100 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Services
          </Link>
          <Link
            href="#pricing"
            className="block hover:text-blue-100 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Pricing
          </Link>
          <Link
            href="#faq"
            className="block hover:text-blue-100 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Contact us
          </Link>
          <button className="w-full bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
            Get started
          </button>
        </div>
      )}
    </header>
  );
}
