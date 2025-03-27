import React from "react";
import { Box, Typography } from "@mui/material";
import Diversity1OutlinedIcon from "@mui/icons-material/Diversity1Outlined";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import { IrisTooltip } from "@joveo/react-iris";
const getDifficultyLabel = (score) => {
  if (score <= 2) return "Very easy";
  if (score <= 4) return "Easy";
  if (score <= 6) return "Moderately difficult";
  if (score <= 8) return "Difficult";
  return "Very difficult";
};

const formatNumber = (num) => {
  return new Intl.NumberFormat().format(num);
};
const getDifficultyColor = (score) => {
  if (!score) return "primary.main";
  if (score <= 2) return "success.main";
  if (score <= 4) return "#4FAD53";
  if (score <= 6) return "#B78422";
  if (score <= 8) return "#E74B4B";
  return "error.main";
};
const extractDays = (descriptionString) => {
  if (!descriptionString) return null;

  // This regex looks for numbers followed by the word "days"
  const daysRegex = /(\d+)\s*days/i;
  const match = descriptionString.match(daysRegex);

  // If a match is found, return the number as an integer
  if (match && match[1]) {
    return parseInt(match[1], 10);
  }

  return null; // Return null if no match is found
};
const HiringDifficulty = ({ data }) => {
  const score = data?.hiringDifficulty || "N/A";
  const daysPeriod = extractDays(data?.typicalPostingDurationInfo?.description);
  return (
    <Box
      className="HiringDifficultyContainer"
      sx={{
        background: "white",
        border: "1px solid",
        borderColor: "border.light",
        borderRadius: "12px",
        p: 3,
        width: "fit-content",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Typography variant="subtitle2Medium" color="text.darker">
          Hiring Difficulty
        </Typography>
        <Typography variant="body1Medium" color="text.main" sx={{ mb: 3 }}>
          Calculations are done by analysing jobs for similar clients and
          supply-demand numbers
        </Typography>
      </Box>

      {/* Score Scale */}
      {score !== "N/A" && score !== null && score !== 0 ? (
        <>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Box
              sx={{
                width: "fit-content",
                position: "relative",
                left: `${(score * 462) / 10 + 61.5}px`,
                transform: "translateX(-50%)",
                textAlign: "center",
                background: "white",
                border: "1px solid",
                borderColor: "border.light",
                borderRadius: "12px",
                px: 1.75,
                py: 1.5,
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: "-8px",
                  left: "50%",
                  transform: "translateX(-50%) rotate(45deg)",
                  width: "16px",
                  height: "16px",
                  background: "white",
                  border: "1px solid",
                  borderColor: "border.light",
                  borderTop: "none",
                  borderLeft: "none",
                },
              }}
            >
              <Typography
                variant="h4"
                color={getDifficultyColor(score)}
                sx={{ fontWeight: "bold" }}
              >
                {String(score).padStart(2, "0")}
              </Typography>
              <Typography variant="body1Regular" color="text.dark">
                {getDifficultyLabel(score)}
              </Typography>
            </Box>
            <Box
              sx={{
                height: "8px",
                width: "462px",
                borderRadius: "4px",
                mx: "61.5px",
                background:
                  "linear-gradient(90deg, #4FAD53 20%, #D3D57C 20% 40%, #FFCC69 40% 60%, #ED8C8C 60% 80%, #E74B4B 80%)",
                mb: 1,
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                width: "462px",
                mx: "61.5px",
              }}
            >
              <Typography variant="body2Regular" color="text.main">
                0
              </Typography>
              <Typography variant="body2Regular" color="text.main">
                10
              </Typography>
            </Box>
          </Box>
          {/* Score Tooltip */}

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              py: 2,
              alignItems: "center",
            }}
          >
            <Typography variant="body2Medium" color="text.main">
              Why is this {getDifficultyLabel(score)}?
            </Typography>
          </Box>
          {/* Metrics */}
          <Box
            sx={{
              display: "flex",
              gap: 4,
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box sx={{ display: "flex", gap: 0.5, flexDirection: "row" }}>
              <Box>
                <Diversity1OutlinedIcon
                  sx={{ color: "success.main", height: "26px", width: "22px" }}
                />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                <Typography variant="body2Medium" color="text.dark">
                  Supply
                </Typography>
                <Typography variant="body1Semibold" color="text.darker">
                  {formatNumber(data?.supplyCount ?? "N/A")}
                </Typography>
                <Typography variant="captionRegular" color="text.dark">
                  {data?.supplyCount > 5000 ? "Very high" : "Very low"}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5, flexDirection: "row" }}>
              <Box>
                <PersonSearchOutlinedIcon
                  sx={{ color: "primary.dark", height: "22px", width: "22px" }}
                />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                <Typography variant="body2Medium" color="text.dark">
                  Demand
                </Typography>
                <Typography variant="body1Semibold" color="text.darker">
                  {formatNumber(data?.demandCount ?? "N/A")}
                </Typography>
                <Typography variant="captionRegular" color="text.dark">
                  {data?.demandCount > 2000 ? "High" : "Low"}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", gap: 0.5, flexDirection: "row" }}>
              <Box>
                <CalendarMonthOutlinedIcon
                  sx={{ color: "#EAD485", height: "24px", width: "22px" }}
                />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}>
                <Typography variant="body2Medium" color="text.dark">
                  Typical posting duration
                </Typography>
                <Typography variant="body1Semibold" color="text.darker">
                  {daysPeriod ? `${daysPeriod} days` : "N/A"}
                </Typography>
                <IrisTooltip
                  title={data?.typicalPostingDurationInfo?.description ?? "N/A"}
                >
                  <Typography
                    variant="captionRegular"
                    color="text.dark"
                    sx={{
                      textDecoration: "underline",
                      textUnderlineOffset: "4px",
                      textDecorationColor: "#A0AEC0",
                      textDecorationStyle: "dotted",
                    }}
                  >
                    {data?.typicalPostingDurationInfo?.value ?? "N/A"}
                  </Typography>
                </IrisTooltip>
              </Box>
            </Box>
          </Box>
        </>
      ) : (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            flexDirection: "column",
            width: "585px",
            height: "258px",
          }}
        >
          <Typography variant="body2Regular" color="text.main">
            No hiring difficulty data available in
          </Typography>
          <Typography variant="body2Regular" color="text.main">
            this location
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default HiringDifficulty;
