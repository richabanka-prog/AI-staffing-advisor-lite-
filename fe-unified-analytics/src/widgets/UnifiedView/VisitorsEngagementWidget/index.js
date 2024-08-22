import React, { useMemo, useState, useEffect } from "react";

import {
  VisitorsEngagementWidgetContainer,
  Header,
  ContentContainer,
  EmptyContainer
} from "./styles";

import EmptyText from "../../../components/common/EmptyText";
import Tab from "../../../components/common/Tab";

import LineChartWithBreakupWidget from "../../common/LineChartWithBreakupWidget";
import LineChartWithProgressStatsWidget from "../../common/LineChartWithProgressStatsWidget";

const TAB_OPTIONS = [{ name: "Visitors" }, { name: "Engagement" }];

const VisitorsEngagementWidget = ({
  data,
  config,
  uiConfig,
}) => {
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0].name)

  return (
    <VisitorsEngagementWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={(opt) => setSelectedTab(opt.name)}
        />
      </Header>
      {
        !!data?.length && (
          <ContentContainer screenWidth={uiConfig?.width}>
            {
              selectedTab === TAB_OPTIONS[0].name && (
                <LineChartWithBreakupWidget
                  data={data}
                  config={{
                    ...config,
                    scoreTargetKey: config?.scoreTargetKeyVisitors,
                    scoreParseType: config?.scoreParseTypeVisitors,
                    scoreLabel: config.scoreLabelVisitors,
                    title: "Visitors"
                  }}

                />
              )
            }
            {
              selectedTab === TAB_OPTIONS[1].name && (
                <LineChartWithProgressStatsWidget
                  data={data}
                  config={{
                    ...config,
                    scoreTargetKey: config?.scoreTargetKeyEngagement,
                    scoreParseType: config?.scoreParseTypeEngagement,
                    scoreLabel: config.scoreLabelEngagement,
                    title: "Score"
                  }}
                />
              )
            }
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
            <EmptyText text="Upgrade your plan to access visitor and engagement insights" />
          </EmptyContainer>
        )
      }
    </VisitorsEngagementWidgetContainer>
  );
};

export default VisitorsEngagementWidget;
