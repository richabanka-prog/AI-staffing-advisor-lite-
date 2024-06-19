import React, { useMemo, useState, useEffect } from "react";

import {
  VisitorsEngagementWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatValue,
  StatLabel,
  StatDescriptionText,
  StatDescriptionContainer,
  EmptyContainer
} from "./styles";

import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";
import EmptyText from "../../../components/common/EmptyText";
import Tab from "../../../components/common/Tab";

import { constructChart, getStats } from "./helpers";
import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import { parseBreakupData } from "./helpers";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";

const TAB_OPTIONS = [{ name: "Visitors" }, { name: "Engagement" }];
const LEGENDS = ["0%", "100%"];

const VisitorsEngagementWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [selection, setSelection] = useState(null);
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0].name)

  const breakupData = parseBreakupData(data, config, selection)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selection, uiConfig);
  }, [data, config, selection, uiConfig]);

  const isMobile = !!uiConfig && uiConfig.width < DEVICE_SIZES_PX.MOBILE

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
        !data?.length && (
          <ContentContainer screenWidth={uiConfig?.width}>
            {
              (!!chartOptions) && (
                <ChartContainer>
                  <Chart options={chartOptions} />
                </ChartContainer>
              )
            }
            <HorizontalBreakupChart
              breakup={breakupData}
              colors={config.colors}
              legends={LEGENDS}
              horizontalBreakupChartContainerStyle={{ paddingTop: "6rem" }}
            />
          </ContentContainer>
        )
      }
      {/* {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      } */}
    </VisitorsEngagementWidgetContainer>
  );
};

export default VisitorsEngagementWidget;
