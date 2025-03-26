import { Box, CircularProgress, Typography } from "@mui/material";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import { keyframes } from "@mui/system";
import Lottie from "lottie-react";
import { animationData } from "./AnimationTransition";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import { styled } from "@mui/material/styles";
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
// const GradientCircularProgress = styled(CircularProgress)(({ theme }) => ({
//   "&": {
//     animation: "animation-c7515d 1.25s linear infinite",
//   },
//   "& .MuiCircularProgress-circle": {
//     stroke: "url(#circularProgressGradient)",
//     strokeLinecap: "round",
//     transition: "stroke 0.5s ease",
//   },
// }));
const MediaPlanAnimation = ({ currentStep }) => {
  return (
    <Box
      sx={{
        height: "calc(100vh - 56px)",
        backgroundColor: "white",
        p: 3,
        overflow: "auto",
      }}
    >
      <Box
        sx={{
          backgroundColor: "background.light",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "12px",
          width: "100%",
          height: "100%",
        }}
      >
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
                gap: 1.5,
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
                <Box sx={{ position: "relative" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12ZM4 12C4 16.41 7.59 20 12 20C16.41 20 20 16.41 20 12C20 7.59 16.41 4 12 4C7.59 4 4 7.59 4 12Z"
                      fill="#A0AEC0"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      fill="url(#paint0_linear_1825_12848)"
                    />
                    <path
                      d="M16.9435 7.93578C16.7484 7.73934 16.4309 7.73878 16.2351 7.93453L10.3528 13.8169C10.1578 14.0119 9.84174 14.0122 9.64637 13.8175L7.76348 11.9419C7.5681 11.7473 7.25205 11.7476 7.05705 11.9426L6.35348 12.6462C6.15822 12.8414 6.15822 13.158 6.35348 13.3533L9.64637 16.6462C9.84163 16.8414 10.1582 16.8414 10.3535 16.6462L17.6476 9.35203C17.8424 9.15726 17.8429 8.84164 17.6489 8.64618L16.9435 7.93578Z"
                      fill="white"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_1825_12848"
                        x1="2"
                        y1="2"
                        x2="26.0708"
                        y2="13.4182"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stop-color="#44A3FF" />
                        <stop offset="0.428167" stop-color="#5B6CFF" />
                        <stop offset="1" stop-color="#FF76FF" />
                      </linearGradient>
                    </defs>
                  </svg>
                </Box>
              ) : (
                <Box position="relative">
                  {/* Define the SVG gradient that will be used */}
                  <svg width="0" height="0">
                    <defs>
                      <linearGradient
                        id="circularProgressGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#1976D2" />
                        <stop offset="40%" stopColor="#283593" />
                        <stop offset="100%" stopColor="#EC407A" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Use the styled component */}
                  <CircularProgress
                    size={22}
                    sx={{
                      transition: "all 0.5s ease",
                      color: "url(#circularProgressGradient)",
                    }}
                  />
                </Box>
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
    </Box>
  );
};

export default MediaPlanAnimation;
