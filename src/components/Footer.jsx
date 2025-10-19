import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-20 bg-[#0f1724] text-white py-10">
      <div className="max-w-[1100px] mx-auto px-6 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <div className="font-semibold text-lg mb-2">Logomark</div>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} All rights reserved</p>
        </div>
        <div className="text-sm text-gray-400 flex flex-col md:flex-row gap-3 md:gap-6">
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Contact</a>
        </div>
      </div>
    </footer>
  );
}
