import React from 'react';
import logoImg from '../assets/logo.png';

export function Logo({ onClick }) {
  return (
    <div onClick={onClick} className="flex items-center cursor-pointer group select-none">
      <img
        src={logoImg}
        alt="Grandeur Net Digital Marketing & I.T Services"
        className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
      />
    </div>
  );
}
