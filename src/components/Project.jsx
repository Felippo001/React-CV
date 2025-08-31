import React from "react";
import { Column, Row } from "./Section";
import { Timeline } from "./Education";


export const Project = ({name, status, timeline, logo, info, company}) => {

    return (
        <Column className="gap-1">
            <Row>
                <Row className="gap-8">
                <div className="text-ORANGE font-bold text-xl">{name}</div>
                    <div className="text-DARK italic font-bold text-xl">{company}</div>
                </Row>
                <Row className="justify-start gap-2 items-center text-GRAY">
                    <div>{status}</div>
                    <Timeline>{timeline}</Timeline>
                </Row>
            </Row>
            <Row>
                <Column className="text-GRAY gap-[2px]">
                    {info}
                </Column>

                {logo && logo}
            </Row>
        </Column>
    )
}