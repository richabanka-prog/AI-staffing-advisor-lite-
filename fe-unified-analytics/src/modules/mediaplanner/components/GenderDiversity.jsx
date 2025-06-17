import React from "react";
import { Box, Typography } from "@mui/material";
import { formatNumber } from "@joveo/react-iris";

const GenderDiversity = ({ data }) => {
  const femaleCandidates = data?.["Female Candidates"];
  const maleCandidates = data?.["Male Candidates"];
  const totalCandidates = femaleCandidates + maleCandidates;
  const femalePercentage = Math.round(
    (femaleCandidates / totalCandidates) * 100
  );
  const malePercentage = 100 - femalePercentage;
  return (
    <Box
      sx={{
        width: "fit-content",
        backgroundColor: "white",
        border: "1px solid",
        borderColor: "border.light",
        borderRadius: "12px",
        padding: 3,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Typography variant="subtitle2Medium" color="text.darker">
        Gender Diversity
      </Typography>
      {totalCandidates > 0 ? (
        <Box>
          <Box
            sx={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
              borderLeft: "2px solid",
              borderLeftColor: "#4DCFE1",
              borderRight: "2px solid",
              borderRightColor: "#5C6BC0",
              px: 1.5,
              mb: 0.5,
              height: "128px",
            }}
          >
            <Box>
              <Typography variant="h4" color="#3D4759">
                {femalePercentage
                  ? `${formatNumber(femalePercentage)}%`
                  : "N/A"}
              </Typography>
              <Typography variant="body1Regular" color="text.dark">
                Female
              </Typography>
              <Typography variant="body1Regular" color="text.dark">
                Candidates
              </Typography>
            </Box>
            <Box>
              <Typography variant="h4" color="#3D4759">
                {malePercentage ? `${formatNumber(malePercentage)}%` : "N/A"}
              </Typography>
              <Typography variant="body1Regular" color="text.dark">
                Male
              </Typography>
              <Typography variant="body1Regular" color="text.dark">
                Candidates
              </Typography>
            </Box>
          </Box>
          <Box sx={{ position: "relative", width: "447px", height: "48px" }}>
            {/* Progress bar container */}

            <Box
              sx={{
                width: "100%",
                height: "12px",
                backgroundColor: "#E2E8F0",
                borderRadius: "4px",
                position: "relative",
              }}
            >
              {/* Female portion */}
              <Box
                sx={{
                  width: `${femalePercentage}%`,
                  height: "100%",
                  backgroundColor: "#4DCFE1",
                  borderRadius: "4px 0 0 4px",
                  borderRight: "1px solid",
                  borderRightColor: "white",
                }}
              />
              {/* Male portion */}
              <Box
                sx={{
                  width: `${malePercentage}%`,
                  height: "100%",
                  backgroundColor: "#5C6BC0",
                  position: "absolute",
                  right: 0,
                  top: 0,
                  borderRadius: "0 4px 4px 0",
                }}
              />
            </Box>
          </Box>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            width: "447px",
            height: "176px",
          }}
        >
          <Typography variant="body2Regular" color="text.main">
            No gender diversity data available in
          </Typography>
          <Typography variant="body2Regular" color="text.main">
            this location
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default GenderDiversity;
