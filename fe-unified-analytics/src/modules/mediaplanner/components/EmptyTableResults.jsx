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
        gap={2}
      >
        <EmptyTableSVG />
        <Typography
          variant="subtitle2SemiBold"
          color={"black"}
          children={"No results found"}
        />
        <Box display={"flex"} flexDirection={"column"} alignItems={"center"}>
          <Typography
            variant="body1Regular"
            color={"#36474F"}
            children={"We couldn't find any results matching your search."}
          />
          <Typography
            variant="body1Regular"
            color={"#36474F"}
            children={
              "Please try refining your search terms or changing the filters."
            }
          />
        </Box>
      </Box>
    </Box>
  );
};

export default EmptyTableResults;
