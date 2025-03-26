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
          children={"Sorry , no data found"}
        />
        <Typography
          variant="subtitle2SemiBold"
          color={"text.dark"}
          children={"Please try again with different input values"}
        />
      </Box>
    </Box>
  );
};

export default EmptyTableResults;
