import React from "react";
import { styled, Tooltip, tooltipClasses } from "@mui/material";

// Shared white tooltip for the whole Predictive Analytics module. `arrow` defaults on (matches the
// legacy custom tooltip). Pass an optional `sx` to override the tooltip-slot styling for the few
// cases that need divergent look; it merges over the base white styling below.
const StyledTooltip = styled(({ className, sx, arrow = true, ...props }) => (
  <Tooltip
    {...props}
    arrow={arrow}
    classes={{ popper: className }}
    slotProps={sx ? { tooltip: { sx } } : undefined}
  />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: "#718096",
    boxShadow: "0px -1px 1px rgba(0, 0, 0, 0.09), 0px 4px 4px rgba(0, 0, 0, 0.11)",
    fontSize: 12,
  },
  [`& .${tooltipClasses.arrow}`]: {
    "&:before, &:after": {
      border: "1px solid",
      borderColor: theme.palette.coolGray?.[300],
      boxShadow: "-1px 0px 1px 0px rgba(0, 0, 0, 0.09), 4px 0px 4px rgba(0, 0, 0, 0.11)",
    },
    color: theme.palette.common.white,
  },
}));

const LightTooltip = StyledTooltip;

export default LightTooltip;
