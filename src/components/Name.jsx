import React from 'react';

const Name = ({name, position, description}) => (
  <div className="w-full text-center">
    <div>
      <div className="text-[2rem] tracking-[0.2em] font-sans text-[#111] font-normal w-full">{name}</div>
    <div className="text-[1.5rem] text-[#bbb] font-sans w-full">{position}</div>
    </div>
    <br/>
    <br/>
    <div className='text-justify text-GRAY italic'>
      {description}
    </div>
  </div>
);

export default Name;