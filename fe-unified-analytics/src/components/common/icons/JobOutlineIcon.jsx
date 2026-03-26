import React from "react";

/**
 * Job / briefcase outline icon.
 * Uses currentColor so parent can control color.
 */
const JobOutlineIcon = ({ width = 16, height = 16, ...props }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M9.33203 1.66699C10.0719 1.66699 10.6649 2.26015 10.665 3V4.33398H13.332C14.072 4.33398 14.665 4.92699 14.665 5.66699V13C14.665 13.74 14.072 14.334 13.332 14.334H2.66504C1.92519 14.3338 1.33203 13.7399 1.33203 13L1.33887 5.66699C1.33887 4.9271 1.92519 4.33416 2.66504 4.33398H5.33203V3C5.33221 2.26026 5.9253 1.66717 6.66504 1.66699H9.33203ZM2.66504 5.66699V13H13.332V5.66699H2.66504ZM6.66504 3V4.33398H9.33203V3H6.66504Z"
      fill="currentColor"
    />
  </svg>
);

export default JobOutlineIcon;
