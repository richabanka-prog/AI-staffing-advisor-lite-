import React from "react";
import { SvgIcon } from "@mui/material";
const ExpectedClickIcon = (props) => {
  return (
    <SvgIcon
      sx={{
        width: props.width ?? "24px",
        height: props.height ?? "24px",
        fill: "none",
      }}
      viewBox="0 0 25 24"
      {...props}
    >
      <g clip-path="url(#clip0_3959_268517)">
        <path
          d="M0.671875 12.8462V10.8154H4.73343V12.8462H0.671875ZM5.04062 20.4381L3.61393 18.9698L6.45701 16.1267L7.92537 17.5534L5.04062 20.4381ZM6.45701 7.5349L3.61393 4.69181L5.04062 3.22346L7.92537 6.10821L6.45701 7.5349ZM21.6305 23L15.408 16.7775L13.924 21.2816L9.33594 8.5L22.1251 13.1326L17.6626 14.7103L23.7914 20.8391L21.6305 23ZM11.5808 5.06155V1H13.6115V5.06155H11.5808ZM18.7353 7.5349L17.2669 6.10821L20.1517 3.22346L21.5784 4.65018L18.7353 7.5349Z"
          fill={props.color ?? "#673AB7"}
        />
      </g>
      <defs>
        <clipPath id="clip0_3959_268517">
          <rect
            width="24"
            height="24"
            fill="white"
            transform="translate(0.671875)"
          />
        </clipPath>
      </defs>
    </SvgIcon>
  );
};

export default ExpectedClickIcon;
