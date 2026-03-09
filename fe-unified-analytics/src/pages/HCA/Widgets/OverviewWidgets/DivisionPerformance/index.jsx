import React, { useMemo } from "react";
import Chart from "../../../../../components/common/Chart";
import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import { constructBarChart } from "./helpers";
import {
  CampaignOverviewWidgetContainer,
  ContentContainer,
  Header,
  SubtitleContainer,
  SubtitleHeading,
  SubtitleText,
  TitleContainer
} from "./styles";

const DivisionPerformanceAlertWidget = ({ config, data }) => {
  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructBarChart({ data, config });
  }, [data, config]);

  return (
    <CampaignOverviewWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
        </TitleContainer>
      </Header>
      {!!chartOptions && !!data?.length ? (
        <ContentContainer orientation={config.orientation}>
          <Chart options={chartOptions} />
        </ContentContainer>
      ) : (
        <WidgetEmptyState />
      )}
      {!!config?.showSubtitle && (
         <SubtitleContainer>
            <SubtitleHeading>{config?.subTitleHeading || ""}</SubtitleHeading>
            <SubtitleText>{config?.subTitle || ""}</SubtitleText>
         </SubtitleContainer>
      )}
    </CampaignOverviewWidgetContainer>
  );
};

export default DivisionPerformanceAlertWidget;