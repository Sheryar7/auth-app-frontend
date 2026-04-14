import React from "react";

const LoadingSpinner = ({ size = "md", text = "Loading..." }) => {
  const sizeClass =
    size === "sm"
      ? "h-5 w-5"
      : size === "lg"
      ? "h-12 w-12"
      : "h-8 w-8";

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      {/* Spinner */}
      <div
        className={`${sizeClass} border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin`}
      ></div>

      {/* Text */}
      {text && <p className="text-gray-400 text-sm">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;