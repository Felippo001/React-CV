import React from "react";
import { twMerge } from 'tailwind-merge';


export const HalfSection = ({children, className = "", ...p}) => {

    return (
        <div 
            {...p}
            className={twMerge("w-[50%]", className)}
        >
            {children}
        </div>
    )
}


export const Row = ({children, className = "", ...p}) => {
    return (
        <div {...p} className={twMerge(`flex flex-row justify-between gap-[5%]`,className)}>
            {children}
        </div>
    )
}

export const Column = ({children, className = "", ...p}) => {
    return (
        <div {...p} className={twMerge('flex flex-col gap-[10mm]', className)}>
            {children}
        </div>
    )
}

