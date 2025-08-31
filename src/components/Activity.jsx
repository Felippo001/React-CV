import React from "react";
import { Row } from "./Section";



export const Activity = ({icon, text}) => {

    return (
        <Row className="justify-start items-center text-[30px] gap-8">
            <div>{icon}</div>
            <div className="text-[20px]">{text}</div>
        </Row>
    )
}