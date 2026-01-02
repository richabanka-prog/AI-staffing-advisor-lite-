import React from 'react';

const Graph1Icon = ({ width = 76, height = 19, ...props }) => {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 76 19" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path 
        d="M12.4278 3.09726C11.572 7.40002 4.22612 11.7855 0.660156 13.4404V18.4052L75.0105 17.3707V0.651917L65.3824 3.09726L57.359 8.47571L53.0798 13.4404L26.3351 8.47571L21.521 13.4404C18.8466 8.19989 13.2837 -1.20549 12.4278 3.09726Z" 
        fill="url(#paint0_linear_2977_86286)"
      />
      <path 
        d="M0.660156 13.4402C4.22612 11.7853 11.572 7.39978 12.4278 3.09702C13.0719 -0.141279 16.3822 4.38502 19.1208 9.05674C20.3604 11.1714 23.2942 11.6116 25.0005 9.85179C25.8341 8.99213 27.0427 8.60682 28.22 8.82537L47.8636 12.4719C51.0935 13.0715 54.3988 11.9099 56.5436 9.42154C57.0847 8.79368 57.708 8.24155 58.3965 7.78001L63.9241 4.07458C64.8897 3.42732 65.9555 2.944 67.0786 2.64414L74.5105 0.659851" 
        stroke="#2196F3" 
        strokeWidth="1.31943" 
        strokeLinecap="round"
      />
      <defs>
        <linearGradient 
          id="paint0_linear_2977_86286" 
          x1="34.8934" 
          y1="-0.212795" 
          x2="34.5733" 
          y2="20.4769" 
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0EA5E9"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Graph1Icon;

