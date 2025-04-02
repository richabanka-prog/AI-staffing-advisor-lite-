import { Box, Skeleton } from "@mui/material";

const WidgetLoader = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        p: 3,
        border: "1px solid",
        borderColor: "border.light",
        backgroundColor: "white",
        width: "fit-content",
        height: "fit-content",
        borderRadius: "12px",
      }}
    >
      <Skeleton variant="rectangular" height={20} width={80} />
      <Skeleton variant="rectangular" height={20} width={160} />
      <Skeleton variant="rectangular" height={200} width={462} />
    </Box>
  );
};

export default WidgetLoader;
