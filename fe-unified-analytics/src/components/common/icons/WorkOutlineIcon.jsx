import React from 'react';

const WorkOutlineIcon = ({ width = 24, height = 24, ...props }) => {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 20 19" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path 
        d="M12 0C13.11 0 14 0.89 14 2V4H18C19.11 4 20 4.89 20 6V17C20 18.11 19.11 19 18 19H2C0.89 19 0 18.11 0 17L0.00976562 6C0.00976562 4.89 0.89 4 2 4H6V2C6 0.89 6.89 0 8 0H12ZM2 6V17H18V6H2ZM8 2V4H12V2H8Z" 
        fill="#388E3C"
      />
    </svg>
  );
};

export default WorkOutlineIcon;

