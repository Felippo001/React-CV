import React from "react";
import { Column, Row } from "./Section";


export const Education = ({children, title, info, time}) => {
    return (
        <Column className="gap-0">
            <Row>
                <div className="text-[#4B7BFF] font-bold text-xl">{title}</div>
                <Timeline>{time}</Timeline>
            </Row>
            <Column className="text-GRAY gap-0 ml-4">
                {info}
            </Column>
        </Column>
    )
}

export const Timeline = ({children}) => {
    return (
        <div className="text-GRAY font-light italic text-sm" >{children}</div>
    )
}