import React from "react";
import { styled, Tooltip, tooltipClasses } from "@mui/material";

const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: "#718096",
    boxShadow:
      "0px -1px 1px rgba(0, 0, 0, 0.09), 0px 4px 4px rgba(0, 0, 0, 0.11)",
    fontSize: 10,
  },
  [`& .${tooltipClasses.arrow}`]: {
    "&:before, &:after": {
      border: "1px solid",
      borderColor: theme.palette.coolGray?.[300],
      boxShadow:
        "-1px 0px 1px 0px rgba(0, 0, 0, 0.09), 4px 0px 4px rgba(0, 0, 0, 0.11)",
    },
    color: theme.palette.common.white,
  },
}));

export default LightTooltip;
