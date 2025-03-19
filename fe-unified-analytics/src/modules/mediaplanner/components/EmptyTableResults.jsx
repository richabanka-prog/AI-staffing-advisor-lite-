import React from "react";
import { Box, Typography } from "@mui/material";
import EmptyTableSVG from "./Nodata";

const EmptyTableResults = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
      }}
    >
      <Box
        display={"flex"}
        flexDirection={"column"}
        alignItems={"center"}
        gap={1}
      >
        <EmptyTableSVG />
        <Typography
          variant="subtitle2SemiBold"
          color={"text.dark"}
          children={"Add performance goals to generate your media plan."}
        />
        <Typography
          variant="subtitle2SemiBold"
          color={"text.dark"}
          children={" your media plan."}
        />
      </Box>
    </Box>
  );
};

export default EmptyTableResults;
