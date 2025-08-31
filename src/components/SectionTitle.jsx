import React from 'react';
import { twMerge } from 'tailwind-merge';

const SectionTitle = ({ children, className }) => (
  <div className={twMerge("w-full flex flex-col items-stretch", className)}>
    <div className="border-t-2 border-[#000] m-0" />
    <div className="text-[1.5rem] tracking-[0.1em] my-[14px] font-sans font-normal uppercase text-left">{children}</div>
    <div className="border-t-2 border-[#000] m-0" />
  </div>
);

export default SectionTitle;
