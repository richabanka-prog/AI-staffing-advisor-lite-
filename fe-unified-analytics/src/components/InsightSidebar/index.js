import React, { useEffect } from "react";
import {
  InsightContentContainer,
  InsightContentTitle,
  InsightSidebarContainer,
  InsightSidebarContent,
  InsightSidebarContentHeader,
  InsightSidebarHeader,
  InsightSidebarHeaderTitle,
  TextBold,
} from "./styles";
import Icon from "../common/Icon";
import InsightContentCard from "./InsightContentCard";
import { useFetchInsights } from "../../api/insights";
import { useLocation } from "react-router-dom";

const InsightSidebar = ({ onClose, params }) => {
  const location = useLocation();

  const buildInsightPayload = () => {
    const entities = [
      { id: params.get("jobgroupId"), type: "JOBGROUP" },
      { id: params.get("campaignId"), type: "CAMPAIGN" },
      { id: params.get("clientId"), type: "CLIENT" },
      { id: params.get("subAccountId"), type: "SUBACCOUNT" },
      { id: params.get("accountId"), type: "ACCOUNT" }
    ];

    const { id: entityId, type: entityType } = entities.find(entity => entity.id) || {};

    return {
      account_id: params.get("accountId"),
      entity_type: entityType,
      entity_id: entityId,
    };
  };

  const {
    data: insights,
    isLoading: isInsightsLoading,
    refetch: refetchInsights,
  } = useFetchInsights(buildInsightPayload());

  useEffect(() => {
    refetchInsights();
  }, [params, refetchInsights]);

  const isProgrammatic = location.pathname.includes("programmatic");

  if (insights?.data && isProgrammatic) {
    return (
      <InsightSidebarContainer>
        <InsightSidebarHeader>
          <InsightSidebarHeaderTitle>
            <Icon
              name="insightsIcon"
              className="insights-icon"
              style={{ height: 28, width: 28, filter: "brightness(2)" }}
            />
            Insights
          </InsightSidebarHeaderTitle>
          <Icon
            name="close"
            className="close-icon"
            height={16}
            width={16}
            onClick={onClose}
            style={{ cursor: "pointer" }}
          />
        </InsightSidebarHeader>
        <InsightSidebarContent>
          <InsightSidebarContentHeader>
            Here are the <TextBold>Insights</TextBold> to improve your overall
            performance.
          </InsightSidebarContentHeader>
          {Object.keys(insights?.data).map((item) => {
            const insightData = insights?.data[item];
            return (
              <InsightContentContainer>
                <InsightContentTitle>
                  {item}
                  <span className="vertical-line"></span>
                </InsightContentTitle>
                {insightData.map((content) => {
                  return (
                    <InsightContentCard
                      key={content.id}
                      name={content.insightName}
                      description={content.insightDescription}
                      insightId={content.id}
                      likedBy={content.likedBy}
                      dislikedBy={content.dislikedBy}
                      onVote={refetchInsights}
                    />
                  );
                })}
              </InsightContentContainer>
            );
          })}
        </InsightSidebarContent>
      </InsightSidebarContainer>
    );
  }
  return null;
};

export default InsightSidebar;
