import React from "react";
import { Column, Row } from "./Section";
import { Timeline } from "./Education";



export const Work = ({title, company, time, info, logo, jobType}) => {
    return (
        <Column className="gap-1">
            <Column className="gap-1">
                <Row className="items-center">
                    <Row className="gap-8">
                        <div className="text-PURPLE font-bold text-xl">{jobType}</div>
                        <div className="text-DARK italic font-bold text-xl">{company}</div>
                    </Row>
                    <Timeline>{time}</Timeline>
                </Row>
                <div className="text-GRAY tracking-widest">{title}</div>
            </Column>
            <Row className="items-center">
                <Column className="text-GRAY gap-[2px]">
                    {info}
                </Column>
                {logo && logo}
            </Row>
        </Column>
    )
}

