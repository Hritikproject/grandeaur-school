import React from 'react';

export function Logo({ onClick }) {
  return (
    <div onClick={onClick} className="flex flex-col items-start cursor-pointer group select-none">
      <div className="border-[2px] border-black p-0.5 bg-white shadow-sm transition-transform group-hover:scale-[1.01]">
        <div className="border border-black flex items-stretch">
          {/* GRANDEAUR box */}
          <div className="bg-white px-2.5 py-1 flex items-center justify-center">
            <span className="font-sans font-extrabold tracking-wider text-[#07552F] text-base sm:text-lg uppercase leading-none">
              GRANDEAUR
            </span>
          </div>
          {/* NET box */}
          <div className="bg-black px-2.5 py-1 flex items-center justify-center">
            <span className="font-mono font-extrabold tracking-widest text-white text-base sm:text-lg uppercase leading-none">
              NET
            </span>
          </div>
        </div>
      </div>
      <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.18em] text-black uppercase mt-0.5 whitespace-nowrap">
        DIGITAL MARKETING & I.T SERVICES
      </span>
    </div>
  );
}
