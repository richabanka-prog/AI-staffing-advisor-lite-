import { Box, Divider, Skeleton, Typography } from "@mui/material";

const ConfigureSekleton = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Box
        className="HeaderContainer"
        sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 3 }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            gap: 1,
          }}
        >
          <Typography variant="subtitle1SemiBold" color="text.dark">
            Media Plan
          </Typography>
          <Divider sx={{ flex: 1 }} />
        </Box>
        <Typography variant="body1Medium" color="text.main">
          See how your budget is distributed across publishers and locations
        </Typography>
      </Box>
      <Box>
        <Box
          sx={{
            px: 3,
            py: 2.5,
            backgroundColor: "white",
            borderTopLeftRadius: "12px",
            borderTopRightRadius: "12px",
            border: "1px solid",
            borderColor: "border.light",
            borderBottom: "none",
          }}
        >
          <Typography variant="subtitle2SemiBold" color="text.darker">
            Configure your media plan
          </Typography>
          <Typography variant="body1Medium" color="text.main">
            Choose a performance goal to see real-time adjustments to your media
            plan.
          </Typography>
        </Box>
        <Box
          className="ConversionmetricGoalsContainer"
          sx={{
            display: "flex",
            flexDirection: "row",
            border: "1px solid",
            borderColor: "border.light",
            backgroundColor: "background.light",
            borderBottom: "none",
          }}
        >
          <Typography
            variant="body2SemiBold"
            color="text.main"
            sx={{
              flex: "40%",
              px: 3,
              py: 1,
              borderRight: "1px solid",
              borderColor: "border.light",
            }}
          >
            CONVERSION METRICS
          </Typography>

          <Typography
            variant="body2SemiBold"
            color="text.main"
            sx={{ flex: "60%", px: 3, py: 1 }}
          >
            PERFORMANCE GOALS
          </Typography>
        </Box>

        {/* Conversion metrics inputs */}
        <Box
          className="ConversionmetricInputGoalsContainer"
          sx={{
            display: "flex",
            flexDirection: "row",
            border: "1px solid",
            borderColor: "border.light",
            backgroundColor: "white",
            borderBottom: "none",
          }}
        >
          <Box
            sx={{
              flex: "40%",
              px: 3,
              py: 1,
              borderRight: "1px solid",
              borderColor: "border.light",
              display: "flex",
              flexDirection: "row",
              alignItems: "baseline",
              gap: 2,
            }}
          >
            <Skeleton variant="text" width={180} height={40} />
            <Divider />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Skeleton variant="text" width={180} height={40} />
            </Box>
          </Box>

          {/* Performance goals inputs */}
          <Box
            sx={{
              flex: "60%",
              px: 3,
              py: 1,
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Skeleton variant="text" width={180} height={40} />
            <Skeleton variant="text" width={180} height={40} />

            <Skeleton variant="text" width={50} height={40} />
          </Box>
        </Box>

        {/* Campaign Strategy */}
        <Box
          className="CampaignStrategyContainer"
          sx={{
            display: "flex",
            flexDirection: "row",
            border: "1px solid",
            borderColor: "border.light",
            backgroundColor: "background.light",
            borderBottom: "none",
          }}
        >
          <Typography
            variant="body2SemiBold"
            color="text.main"
            sx={{
              px: 3,
              py: 1,
            }}
          >
            CAMPAIGN STRATEGY
          </Typography>
        </Box>

        {/* Trading Strategy */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            border: "1px solid",
            borderColor: "border.light",
            backgroundColor: "white",
          }}
        >
          <Box
            sx={{
              borderBottom: "1px solid",
              borderColor: "border.light",
              p: 3,
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Skeleton variant="text" width={180} height={40} />

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Divider />
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      width: "180px",
                    }}
                  >
                    <Skeleton variant="text" width={180} height={40} />
                    <Box
                      sx={{
                        width: 40,
                        height: 20,

                        borderRadius: 10,
                        position: "relative",
                        cursor: "pointer",
                        transition: "background-color 0.3s",
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          width: 16,
                          height: 16,
                          bgcolor: "white",
                          borderRadius: "50%",
                          top: 2,
                          transition: "left 0.3s",
                        }}
                      />
                    </Box>
                  </Box>
                  <Divider />
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      width: "180px",
                    }}
                  >
                    <Skeleton variant="text" width={180} height={40} />
                    <Box
                      sx={{
                        width: 40,
                        height: 20,

                        borderRadius: 10,
                        position: "relative",
                        cursor: "pointer",
                        transition: "background-color 0.3s",
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          width: 16,
                          height: 16,
                          bgcolor: "white",
                          borderRadius: "50%",
                          top: 2,
                          transition: "left 0.3s",
                        }}
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Skeleton variant="text" width={180} height={40} />
            <Skeleton variant="text" width={180} height={40} />
          </Box>

          <Box
            sx={{ display: "flex", justifyContent: "flex-end", gap: 2, p: 2 }}
          >
            <Skeleton variant="text" width={60} height={40} />
          </Box>
        </Box>
      </Box>
      <Box
        sx={{
          mt: 4,
          mb: 3,
          p: 3,
          backgroundColor: "white",
          borderRadius: "12px",
          border: "1px solid",
          borderColor: "border.light",
        }}
      >
        <Skeleton variant="text" width={180} height={40} />

        <Box
          sx={{ display: "flex", gap: 10, overflowX: "scroll", width: "100%" }}
        >
          {/* Expected clicks */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Skeleton variant="text" width={30} height={20} />
            <Skeleton variant="text" width={64} height={20} />
            <Skeleton variant="text" width={80} height={20} />
          </Box>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: "48px", alignSelf: "center" }}
          />
          {/* Expected applies */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Skeleton variant="text" width={30} height={20} />
            <Skeleton variant="text" width={64} height={20} />
            <Skeleton variant="text" width={80} height={20} />
          </Box>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: "48px", alignSelf: "center" }}
          />
          {/* Expected CPA */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Skeleton variant="text" width={30} height={20} />
            <Skeleton variant="text" width={64} height={20} />
            <Skeleton variant="text" width={80} height={20} />
          </Box>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: "48px", alignSelf: "center" }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Skeleton variant="text" width={30} height={20} />
            <Skeleton variant="text" width={64} height={20} />
            <Skeleton variant="text" width={80} height={20} />
          </Box>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: "48px", alignSelf: "center" }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Skeleton variant="text" width={30} height={20} />
            <Skeleton variant="text" width={64} height={20} />
            <Skeleton variant="text" width={80} height={20} />
          </Box>
          <Divider
            orientation="vertical"
            flexItem
            sx={{ height: "48px", alignSelf: "center" }}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Skeleton variant="text" width={30} height={20} />
            <Skeleton variant="text" width={64} height={20} />
            <Skeleton variant="text" width={80} height={20} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ConfigureSekleton;
