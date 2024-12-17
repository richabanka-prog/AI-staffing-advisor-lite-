import React, { useMemo, useState, useEffect } from "react";

import {
  VisitorsEngagementWidgetContainer,
  Header,
  ContentContainer,
} from "./styles";

import Tab from "../../../components/common/Tab";

import LineChartWithBreakupWidget from "../../common/LineChartWithBreakupWidget";
import LineChartWithProgressStatsWidget from "../../common/LineChartWithProgressStatsWidget";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const TAB_OPTIONS = [{ name: "Visitors" }, { name: "Engagement" }];

const VisitorsEngagementWidget = ({
  data,
  config,
  uiConfig,
}) => {
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0].name)

  const handleTabChange = (option) => {
    setSelectedTab(option.name);

    if (!!option) {
      onTrackMixPanelEvent("Overview Analytics Widget Action", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        "Screen name": config?.screenName || "Programmatic Analytics",
        "Selection Made": option?.name,
      });
    }
  };

  return (
    <VisitorsEngagementWidgetContainer isEmpty={!data?.length}>
      <Header screenWidth={uiConfig?.width}>
        <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={handleTabChange}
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
                  uiConfig={uiConfig}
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
                  uiConfig={uiConfig}
                />
              )
            }
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <WidgetEmptyState />
        )
      }
    </VisitorsEngagementWidgetContainer>
  );
};

export default VisitorsEngagementWidget;
