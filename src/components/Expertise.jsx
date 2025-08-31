import React from "react";
import { Row } from "./Section";
import SkillLevel from "./SkillLevel";



export const Expertise = ({icon, description, percent}) => {
    return (
        <Row className="justify-between items-center">
            <ExpertiseSkillLevel icon={icon} percent={percent} />
            <div className="text-GRAY font-bold text-lg"> 
                {description}
            </div>
        </Row>
    )
}

export const ExpertiseSkillLevel = ({icon, percent}) => {
    return (
        <SkillLevel icon={icon} percent={percent} radius={25} stroke={5} />
    )
}