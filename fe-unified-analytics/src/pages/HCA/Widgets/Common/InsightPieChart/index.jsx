import React, { useMemo } from "react";
import {
  WidgetContainer,
  Header,
  TitleContainer,
  ContentContainer,
  SubtitleContainer,
  SubtitleText,
  LegendsContainer,
  Legend,
  LegendContent,
  Marker,
  Label,
} from "./styles";
import Title from "../../../../../components/common/Title";
import Chart from "../../../../../components/common/Chart";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";
import { constructPieChart, getLegends } from "./helpers";


const InsightPieChartWidget = ({ config, data }) => {
  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null;
    return constructPieChart({ data, config });
  }, [data, config]);

  const legends = getLegends({ data, config });

  return (
    <WidgetContainer isEmpty={!data?.length || !chartOptions} width={config?.width}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
        </TitleContainer>
      </Header>
      {!!chartOptions && !!data?.length ? (
        <ContentContainer orientation={config.orientation}>
          <Chart options={chartOptions} />
          <LegendsContainer>
            {
              !!legends?.length &&
              legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <LegendContent>
                    <Label>{legend.label}</Label>
                  </LegendContent>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      ) : (
        <WidgetEmptyState />
      )}
      {!!config?.showSubtitle && (
        <SubtitleContainer style={{ width: "fit-content" }}>
          <SubtitleText
            dangerouslySetInnerHTML={{ __html: config?.subTitle || "" }}
          />
        </SubtitleContainer>
      )}
    </WidgetContainer>
  );
};

export default InsightPieChartWidget;