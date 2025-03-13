import React from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import Option from "../../../components/common/Sidebar/Section/Option";
import { Box } from "@mui/material";

const SideSMPOption = ({ isExpanded }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const handleOptionClick = (route) => {
    // Preserve existing query params
    navigate({
      pathname: route,
      search: searchParams.toString(),
    });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 56 }}>
      <Box sx={{display: "flex", flexDirection: "column", gap: 1.5 , }}>
      <Option
        icon="storefront-grey"
        hoverIcon="storefront-blue"
        text="Market Insights"
        active={location.pathname.includes("/media-planner/market-mp-insights")}
        isExpanded={isExpanded}
        onClick={() => handleOptionClick("/media-planner/market-mp-insights")}
      />
      <Option
        icon="newsmode-grey"
        hoverIcon="newsmode-blue"
        text="Media Plan"
        active={location.pathname.includes("/media-planner/media-plan")}
        isExpanded={isExpanded}
        onClick={() => handleOptionClick("/media-planner/media-plan")}
      />
      </Box>
      <Option
        icon="chart-in-box"
        hoverIcon="programmatic-active"
        text="UA Dashboard"
        isExpanded={isExpanded}
        onClick={() => handleOptionClick("/")}
      />
    </Box>
  );
};

export default SideSMPOption;
