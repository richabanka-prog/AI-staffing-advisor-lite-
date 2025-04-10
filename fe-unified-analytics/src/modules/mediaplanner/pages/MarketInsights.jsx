import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useGlobalDataStore } from "../../../stores/global";
import { useShallow } from "zustand/react/shallow";
import { mediaPlannerClient } from "../../../helpers/axiosClient";
import {
  Box,
  Typography,
  Divider,
  Skeleton,
  CircularProgress,
} from "@mui/material";
import { IrisSelect } from "@joveo/react-iris";
import HiringDifficulty from "../components/HiringDifficulty";
import CompetitorBarGraph from "../components/CompetitorBarGraph";
import EthnicDiversity from "../components/EthnicDiversity";
import GenderDiversity from "../components/GenderDiversity";
import WidgetLoader from "../components/WidgetLoader";
import InsightsIcon from "@mui/icons-material/Insights";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmptyTableSVG from "../components/Nodata";

const MarketInsightsSMP = () => {
  const [campaignList, setCampaignList] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState([]);
  const [isEmptyCampaignError, setIsEmptyCampaignError] = useState(false);
  const [isEmptyCampaignDataError, setIsEmptyCampaignDataError] =
    useState(false);
  const [enableMarketInsights, setEnableMarketInsights] = useState(true);
  const { isSMPDataLoading } = useGlobalDataStore(
    useShallow((state) => ({
      isSMPDataLoading: state.isSMPDataLoading,
    }))
  );
  const navigate = useNavigate();
  const [marketInsightsData, setMarketInsightsData] = useState(null);
  const [isCampaignLoading, setIsCampaignLoading] = useState(false);
  const [isMarketInsightsLoading, setIsMarketInsightsLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const customerId = searchParams.get("customerId");
  const campaignId = searchParams.get("campaignId");
  const getClientCampaignData = async () => {
    setIsCampaignLoading(true);
    setIsMarketInsightsLoading(true);
    try {
      const response = await mediaPlannerClient.get(
        `/campaigns/client/${customerId}`
      );
      if (response.status === 200 && response?.data.count > 0) {
        setIsEmptyCampaignError(false);
        const campaigns = response.data?.data?.map((campaign) => ({
          display: campaign.name,
          value: campaign.id,
        }));
        setCampaignList(campaigns);
        setSelectedCampaign([campaigns[0]]);
        if (!searchParams.get("campaignId")) {
          setSearchParams((prev) => {
            prev.set("campaignId", campaigns[0].value);
            return prev;
          });
        }
      } else if (response?.data.count === 0) {
        setIsEmptyCampaignError(true);
        setCampaignList([]);
        setMarketInsightsData(null);
      }
    } catch (error) {
      navigate("/error");
    } finally {
      setIsCampaignLoading(false);
      setIsMarketInsightsLoading(false);
    }
  };

  const getMarketIngightsDataforCampaign = async () => {
    setIsMarketInsightsLoading(true);
    try {
      const response = await mediaPlannerClient.get(
        `/client/${customerId}/campaign/${campaignId}`
      );
      if (response.status === 200 && response?.data?.data) {
        setMarketInsightsData(response?.data?.data);
        setIsEmptyCampaignDataError(false);
        setEnableMarketInsights(response?.data?.data?.enableMarketInsights);
      } else if (!response?.data?.data) {
        setIsEmptyCampaignDataError(true);
        setMarketInsightsData(null);
      }
    } catch (error) {
      navigate("/error");
    } finally {
      setIsMarketInsightsLoading(false);
    }
  };
  useEffect(() => {
    if (campaignId) {
      getMarketIngightsDataforCampaign();
    }
  }, [campaignId]);
  useEffect(() => {
    if (customerId) {
      getClientCampaignData();
    }
  }, [customerId]);

  return isSMPDataLoading ? (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <CircularProgress size={40} sx={{ color: "primary.main" }} />
    </Box>
  ) : (
    <Box
      className="MarketInsightsWrapper"
      sx={{
        py: 3,
        px: 6,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: 3,
        overflow: "hidden",
      }}
    >
      <Box
        className="HeaderContainer"
        sx={{ display: "flex", flexDirection: "column", gap: 1 }}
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
            Market Insights
          </Typography>
          <Divider sx={{ flex: 1 }} />
        </Box>
        <Typography variant="body1Medium" color="text.main">
          Understanding supply-demand and competition
        </Typography>
      </Box>
      {isEmptyCampaignError ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "calc(100vh - 183px)",
            backgroundColor: "white",
            borderRadius: "12px",
            border: "1px solid",
            borderColor: "border.light",
            p: 3,
            flexDirection: "column",
            gap: 3,
          }}
        >
          <EmptyTableSVG />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 0.5,
              alignItems: "center",
            }}
          >
            <Typography variant="subtitle2SemiBold" color="text.darker">
              No campaigns available
            </Typography>
            <Typography variant="subtitle2SemiBold" color="text.darker">
              for this client
            </Typography>
          </Box>
        </Box>
      ) : (
        <>
          <Box>
            {isCampaignLoading ? (
              <Skeleton variant="rectangular" height={40} width={344} />
            ) : (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0,
                  border: "1px solid #E0E0E0", // Add border to container
                  borderRadius: "8px", // Optional: rounded corners
                  backgroundColor: "white",
                  width: "fit-content",
                  pl: 1.5,
                }}
              >
                <Typography variant="body1Medium" color="text.darker">
                  Campaign:
                </Typography>
                <IrisSelect
                  options={campaignList ?? []}
                  selectedValues={selectedCampaign ?? []}
                  showSearch={true}
                  mergeHelperTextElement={false}
                  maxWidth={"344px"}
                  sx={{
                    minWidth: "120px",
                    backgroundColor: "transparent",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "none", // Remove the IrisSelect border
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      border: "none", // Remove border on hover
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      border: "none", // Remove border when focused
                    },
                    "& .MuiSelect-icon": {
                      right: "4px",
                    },
                    "& .MuiInputBase-input": {
                      pl: 0.5,
                    },
                  }}
                  onSelect={(opt) => {
                    setSelectedCampaign(opt);
                    setSearchParams((prev) => {
                      prev.set("campaignId", opt[0].value);
                      return prev;
                    });
                  }}
                />
              </Box>
            )}
          </Box>
          {isEmptyCampaignDataError ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "calc(100vh - 183px)",
                backgroundColor: "white",
                borderRadius: "12px",
                border: "1px solid",
                borderColor: "border.light",
                p: 3,
                flexDirection: "column",
                gap: 3,
              }}
            >
              <EmptyTableSVG />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.5,
                  alignItems: "center",
                }}
              >
                <Typography variant="subtitle2SemiBold" color="text.darker">
                  No insights available. Please select
                </Typography>
                <Typography variant="subtitle2SemiBold" color="text.darker">
                  a different campaign.
                </Typography>
              </Box>
            </Box>
          ) : (
            <Box
              className="MarketInsightsWidgetsContainer"
              sx={{
                overflowY: "auto",
                height: "100vh",
                display: "flex",
                flexWrap: "wrap",
                gap: 3,
                pb: 3,
                mb: 3,
              }}
            >
              {isMarketInsightsLoading ? (
                <>
                  <WidgetLoader />
                  <WidgetLoader />
                  <WidgetLoader />
                  <WidgetLoader />
                  <Box
                    sx={{
                      display: "flex",
                      gap: 3,
                      width: `fit-content`,
                      backgroundColor: "white",
                      borderRadius: "12px",
                      border: "1px solid",
                      borderColor: "border.light",
                      p: 3,
                    }}
                  >
                    <Skeleton variant="rectangular" height={40} />
                    <Skeleton variant="rectangular" height={40} width={924} />
                  </Box>
                </>
              ) : enableMarketInsights ? (
                <>
                  <HiringDifficulty data={marketInsightsData} />
                  <CompetitorBarGraph data={marketInsightsData?.competition} />
                  <EthnicDiversity data={marketInsightsData?.ethnicDiversity} />
                  <GenderDiversity data={marketInsightsData?.genderDiversity} />
                  <Box
                    sx={{
                      display: "flex",
                      p: 3,
                      backgroundColor: "white",
                      borderRadius: "12px",
                      border: "1px solid",
                      borderColor: "border.light",
                      justifyContent: "space-between",
                      width: "100%",
                      maxWidth: "1280px",
                    }}
                  >
                    <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                      <Box
                        sx={{
                          backgroundColor: "warning.lighter",
                          height: "32px",
                          width: "32px",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <InsightsIcon
                          sx={{
                            color: "warning.dark",
                            width: "20px",
                            height: "20px",
                          }}
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        <Typography
                          variant="subtitle2Medium"
                          color="text.darker"
                        >
                          More Market Insights
                        </Typography>
                        <Typography variant="body2Regular" color="text.main">
                          Salaries, gender reports and much more market insights
                          in Unified Analytics
                        </Typography>
                      </Box>
                    </Box>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      onClick={(e) => {
                        e.preventDefault();
                        window.open("/market-insights", "_blank");
                      }}
                    >
                      <Typography
                        variant="body1Medium"
                        color="primary.main"
                        sx={{ cursor: "pointer" }}
                      >
                        Detailed insights
                      </Typography>
                      <ArrowForwardIcon
                        sx={{ color: "primary.main", cursor: "pointer" }}
                      />
                    </Box>
                  </Box>
                </>
              ) : (
                <Box
                  className="MarketInsightsWrapper"
                  sx={{
                    px: 6,
                    height: "calc(100vh - 251px)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    overflow: "hidden",
                    backgroundColor: "white",
                    borderRadius: "12px",
                    border: "1px solid",
                    borderColor: "border.light",
                    p: 3,
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                  }}
                >
                  <Typography variant="body1SemiBold" color="text.darker">
                    Market insights are not enabled for this campaign.
                  </Typography>
                  <Typography variant="body1Regular" color="text.dark">
                    Change campaign to view market insights.
                  </Typography>
                </Box>
              )}
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default MarketInsightsSMP;
