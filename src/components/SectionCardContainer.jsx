import React from "react";

const SectionCardContainer = ({
  children,
  className = "",
  height,
  bgColor = "bg-white/80",
  ref,
}) => {
  return (
    <div
      className={`card ${bgColor} w-full backdrop-blur-md rounded-[16px] p-6 shadow-table overflow-y-auto overflow-x-hidden ${className} ${
        height ? height : "h-full"
      }`}
      ref={ref}
    >
      {children}
    </div>
  );
};

const SectionCardHeader = ({ children, className = "", bgColor }) => {
  return (
    <div
      className={`${bgColor ?? "bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100"} px-6 py-4 rounded-t-[8px] flex flex-col sm:flex-row sm:items-center sm:justify-between z-30 ${className}`}
    >
      {children}
    </div>
  );
};

const SectionCardBody = ({ children, className = "" }) => {
  return <div className={`w-full ${className}`}>{children}</div>;
};

export { SectionCardContainer, SectionCardHeader, SectionCardBody };
