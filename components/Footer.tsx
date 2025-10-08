
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-12 py-4 bg-white/10 backdrop-blur-lg">
      <div className="container mx-auto px-4 text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} Malaisha by GS Legacy. All rights reserved.</p>
        <p className="text-sm">350 4de Laan, Nababeep, 8265 | ryanvandenheever@outlook.com</p>
      </div>
    </footer>
  );
};

export default Footer;
