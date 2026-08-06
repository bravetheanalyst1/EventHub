import React from 'react';
const Logo = ({ color = '#1D4ED8', width = 180, height = 38 }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 240 50" 
      width={width} 
      height={height}
    >
      {/* Icon */}
      <g fill={color}>
        <rect x="10" y="12" width="8" height="26" rx="4" />
        <rect x="22" y="18" width="8" height="20" rx="4" opacity="0.8" />
        <rect x="34" y="24" width="8" height="14" rx="4" opacity="0.6" />
        <circle cx="26" cy="10" r="3.5" />
      </g>
      
      {/* Text */}
      <text 
        x="54" 
        y="34" 
        fill={color} 
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
        letterSpacing="-0.5px"
      >
        <tspan fontSize="25" fontWeight="900">event</tspan>
        <tspan fontSize="25" fontWeight="400">hub</tspan>
      </text>
    </svg>
  );
};
export default Logo;