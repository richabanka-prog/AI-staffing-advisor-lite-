import { Box, CircularProgress, Typography } from "@mui/material";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import { keyframes } from "@mui/system";
import Lottie from "lottie-react";
import { animationData } from "./AnimationTransition";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const animationSteps = [
  {
    text: "Smart Matching jobs to 30,000+ publisher network.",
  },
  {
    text: "More applicants for every dollar.",
  },
  {
    text: "Learn from past performance",
  },
  {
    text: "Omni-Channel Reach",
  },
];

const MediaPlanAnimation = ({ currentStep }) => {
  console.log(currentStep, "currentStep");
  return (
    <Box
      sx={{
        position: "fixed",
        height: "calc(100vh - 56px)",
        backgroundColor: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        width: "90vw",
        backgroundColor: "#ffffff",
        borderRadius: "12px",
      }}
    >
      {/* Lottie Animation */}
      <Box
        sx={{
          mb: 6, // Add margin bottom to create space between animation and text
          transition: "opacity 0.5s ease",
        }}
      >
        <Lottie
          animationData={animationData}
          loop={true}
          autoplay={true}
          style={{ width: 200, height: 200 }}
        />
      </Box>
      <Typography variant="h5" color="text.dark">
        Our &nbsp;
        <Typography
          component="span"
          variant="h5"
          sx={{
            backgroundImage:
              "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)",
            mixBlendMode: "hard-light",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          AI Engine
        </Typography>
        &nbsp; is creating a
      </Typography>
      <Typography variant="h5" color="text.dark">
        &nbsp;
        <Typography
          component="span"
          variant="h5"
          sx={{
            backgroundImage:
              "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)",
            mixBlendMode: "hard-light",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Media plan
        </Typography>
        &nbsp; for you
      </Typography>

      {/* Animation Steps */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          maxWidth: "600px",
          animation: `${slideUp} 2s ease forwards`,
          p: 3,
        }}
      >
        {animationSteps.map((step, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              opacity: 1, // Always visible
              transition: "color 0.5s ease",
              p: "18px 16px",
              backgroundColor: "background.light",
              borderRadius: "8px",
              border: "1px solid",
              borderColor: "border.light",
            }}
          >
            {index + 1 <= currentStep ? (
              <Box sx={{ position: "relative", width: 24, height: 24 }}>
                <svg
                  style={{ width: 0, height: 0, position: "absolute" }}
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <linearGradient
                      id="icon-gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#1976D2" />
                      <stop offset="50%" stopColor="#283593" />
                      <stop offset="100%" stopColor="#EC407A" />
                    </linearGradient>
                  </defs>
                </svg>

                <CheckCircleOutlineOutlinedIcon
                  sx={{
                    fontSize: 24,
                    fill: "url(#icon-gradient)",
                    color: "url(#icon-gradient)",
                    mixBlendMode: "hard-light",
                    transition: "all 0.5s ease",
                  }}
                />
              </Box>
            ) : (
              <CircularProgress
                size={24}
                sx={{
                  transition: "color 0.5s ease",
                  color: "#DADADA",
                }}
              />
            )}
            <Typography
              variant="body1Regular"
              sx={
                index + 1 <= currentStep
                  ? {
                      backgroundImage:
                        "linear-gradient(115.64deg, #1976D2 -35.94%, #283593 30.57%, #EC407A 168.42%)",
                      mixBlendMode: "hard-light",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                      transition: "backgroundImage 0.5s ease",
                    }
                  : { color: "text.dark", transition: "color 0.5s ease" }
              }
            >
              {step.text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default MediaPlanAnimation;
