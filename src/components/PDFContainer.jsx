import React from "react";



const PDFContainer = ({ children }) => (
  <div
    className="h-auto w-[210mm]"
    // style={{
    //   width: "210mm",
    //   height: "auto",
      
    // //   margin: "0 auto",
    // //   background: "#fff",
    // //   boxShadow: "0 0 8px rgba(0,0,0,0.1)",
    // //   padding: "20mm", // padding in mm
    // //   boxSizing: "border-box",
    // }}
  >
    {children}
  </div>
);

export default PDFContainer