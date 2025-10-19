import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../assets/images/logo.png';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '#how', label: 'How it Works' },
    { href: '#products', label: 'Products' },
    { href: '#integrations', label: 'Integrations' },
    { href: '#usecases', label: 'Use Cases' },
    { href: '#blogs', label: 'Blogs' },
    { href: '#casestudy', label: 'Case Study' },
    { href: '#examples', label: 'Examples' },
  ];

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="container-fixed flex items-center justify-between h-16">
        
       <div className="flex items-center gap-3">
  <img
    src={Logo}
    alt="App logo"
    className="w-10 h-10 object-contain"
  />
  <span className="font-semibold text-gray-900 text-lg">iWiz</span>
</div>


       
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-gray-700 hover:text-[var(--brand-primary)] transition"
            >
              {l.label}
            </a>
          ))}
        </nav>

        
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/login"
            className="px-4 py-1.5 border border-[var(--brand-primary)] text-[var(--brand-primary)] rounded-md text-sm font-medium hover:bg-[var(--brand-primary)] hover:text-white transition"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-1.5 border border-[var(--brand-primary)] text-[var(--brand-primary)] rounded-md text-sm font-medium hover:bg-[var(--brand-primary)] hover:text-white transition"
          >
            Register
          </Link>
        </div>

        
        <div className="lg:hidden">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="p-2 rounded-md border"
          >
            {open ? (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

     
      <div
        className={`${
          open ? 'block' : 'hidden'
        } lg:hidden border-t border-gray-100 bg-white`}
      >
        <div className="px-4 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="block text-gray-800 font-medium py-2"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/login"
            className="block border border-[var(--brand-primary)] text-[var(--brand-primary)] rounded-md text-center py-2"
            onClick={() => setOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/register"
            className="block border border-[var(--brand-primary)] text-[var(--brand-primary)] rounded-md text-center py-2"
            onClick={() => setOpen(false)}
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
