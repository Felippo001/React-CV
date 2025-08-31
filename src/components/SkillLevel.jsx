import React from "react";
// import "./SkillLevel.css";

const SkillLevel = ({ percent, icon, radius = 35, stroke = 7 }) => {
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (percent / 100) * circumference;

  return (
    <div className={`relative inline-block `} style={{height: `${radius*2}px`, width: `${radius*2}px`}}>
      <svg
        height={radius * 2}
        width={radius * 2}
        className="absolute top-0 left-0"
      >
        {/* Hintergrundkreis */}
        <circle
          stroke="#bdbdbd"
          fill="white"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        {/* Fortschrittskreis */}
        <circle
          stroke="#444"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + " " + circumference}
          style={{ strokeDashoffset, transition: "stroke-dashoffset 0.6s" }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          transform={`rotate(-90 ${radius} ${radius})`}
        />
      </svg>
      <span style={{height: `${radius}px`, width: `${radius}px`}} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[36px] flex items-center justify-center">{icon}</span>

    </div>
  );
};

export const LanguageSkillLevel = ({ language, percent, width = "w-32" }) => {
  // Clamp progress between 0 and 1
  const safeProgress = Math.max(0, Math.min(1, percent / 100));

  return (
    <div className={`flex flex-col items-center ${width}`}>
      <span className="text-gray-500 mb-1">{language}</span>
      <div className="w-full h-2 bg-gray-200 rounded-full">
        <div
          className="h-2 bg-gray-400 rounded-full transition-all duration-300"
          style={{ width: `${safeProgress * 100}%` }}
        />
      </div>
    </div>
  );
};


export default SkillLevel;
