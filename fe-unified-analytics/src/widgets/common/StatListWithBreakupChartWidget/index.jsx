import { useMemo } from "react";

import {
  StatListWithBreakupChartWidgetContainer,
  Header,
  Body,
  StatsContiner,
  StatValue,
  StatTitle,
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { parseData } from "./helpers";

const StatListWithBreakupChartWidget = ({
  data,
  config,
  onDownload
}) => {
  const breakupData = useMemo(() => parseData(data, config), [data, config]);

  return (
    <StatListWithBreakupChartWidgetContainer isEmpty={!data?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          !!breakupData?.length && (
            <>
              {
                breakupData.map(item => (
                  <StatsContiner key={item.label}>
                    <StatTitle>{item.label}</StatTitle>
                    <StatValue>{item.value}</StatValue>
                    <HorizontalBreakupChart
                      breakup={item.breakup}
                      colors={config.colors}
                      horizontalBreakupChartContainerStyle={{ paddingTop: "5rem" }}
                    />
                  </StatsContiner>
                ))
              }
            </>
          )
        }
        {
          (!data?.length || !breakupData?.length) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </StatListWithBreakupChartWidgetContainer>
  );
};

export default StatListWithBreakupChartWidget;
