import { Box, Typography } from "@mui/material";
import React from "react";
import { PRIORITY_COLOR_MAP } from "../../../constants";

const PriorityChip = ({ insightPriority }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        py: "4px",
        px: "8px",
        borderRadius: "8px",
        backgroundColor: PRIORITY_COLOR_MAP[insightPriority]?.bgColor,
      }}
    >
      <Typography
        variant="body2Medium"
        color={PRIORITY_COLOR_MAP[insightPriority]?.color}
      >
        {PRIORITY_COLOR_MAP[insightPriority]?.label || insightPriority}
      </Typography>
    </Box>
  );
};

export default PriorityChip;
