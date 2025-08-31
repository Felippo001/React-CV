import React from "react";
import { Row } from "./Section";
import { twMerge } from "tailwind-merge";


export const Personal = ({children, className = "", ...p}) => {
    return (
        <Row {...p} className={twMerge("justify-between items-center", className)}>
            {children}
        </Row>
    )
}

export const PersonalIcon = ({children, className = "", ...p}) => {
    return (
        <div {...p} className={twMerge("text-[32px]", className)}>
            {children}
        </div>
    )
}

export const PersonalText = ({children, className = "", ...p}) => {
    return (
        <div  {...p} className={twMerge("text-GRAY text-end text-[18px]", className)}>
            {children}
        </div>
    )
}

