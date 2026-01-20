import { useState } from "react";

import {
  VisitorsEngagementWidgetContainer,
  Header,
  Body,
} from "./styles";

import Tab from "../../../components/common/Tab";

import LineChartWithBreakupWidget from "../../common/LineChartWithBreakupWidget";
import LineChartWithProgressStatsWidget from "../../common/LineChartWithProgressStatsWidget";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

const TAB_OPTIONS = [{ name: "Visitors" }, { name: "Engagement" }];

const VisitorsEngagementWidget = ({
  data,
  config,
  onDownload
}) => {
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0].name)

  const handleTabChange = (option) => {
    setSelectedTab(option.name);
  };

  return (
    <VisitorsEngagementWidgetContainer isEmpty={!data?.length}>
      <Header>
        <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={handleTabChange}
        />
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          !!data?.length && (
            <>
              {
                selectedTab === TAB_OPTIONS[0].name && (
                  <LineChartWithBreakupWidget
                    data={data}
                    config={{
                      ...config,
                      scoreKey: config?.scoreKeyVisitors,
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
                      scoreKey: config?.scoreKeyEngagement,
                      scoreParseType: config?.scoreParseTypeEngagement,
                      scoreLabel: config.scoreLabelEngagement,
                      title: "Score"
                    }}
                  />
                )
              }
            </>
          )
        }
        {
          !data?.length && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </VisitorsEngagementWidgetContainer>
  );
};

export default VisitorsEngagementWidget;
