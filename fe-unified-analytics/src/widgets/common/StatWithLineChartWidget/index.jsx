import React, { useEffect, useMemo, useState } from "react";

import {
  StatWithLineChartWidgetContainer,
  Header,
  Body,
  ContentContainer,
  ChartContainer,
  ChartScoreContainer,
  ScoreText,
  LabelText,
  Label,
  Marker,
  LegendsContainer,
  Legend,
  Description,
  StatsIconContainer,
  TitleContainer
} from "./styles";

import Icon from "../../../components/common/Icon";
import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Dropdown from "../../../components/common/Dropdown";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChart, getScore } from "./helpers";
import { formatNumberThousandSeparated, getCurrencySign } from "../../../utils/helpers";
import { CURRENCY_SIGN_TO_KEY_MAP, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const StatWithLineChartWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const currencySign = getCurrencySign(data)

  const chartOptions = useMemo(() => {
    return constructChart({ data, config, filter: selectedMetric, currencySign });
  }, [data, config, selectedMetric, currencySign]);

  const score = getScore(data, config, selectedMetric);

  const onMetricChange = (option) => {
    setSelectedMetric(option);
    if (!!onFilterChange && !!config?.isTriggerLocalFilterRequired) {
      onFilterChange({
        field: config?.metricUpdateFilter,
        value: option?.[config?.optionIdKey],
      });
    }
    if (!!option) {
      Mixpanel.trackEvent("Stat with line chart widget option selected", {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
        [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.[config?.optionIdKey],
      });
    }
  };

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelectedMetric((sel) => sel || config?.options[0]);
    }
  }, [config]);

  return (
    <StatWithLineChartWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {
            config?.optionSelection && (
              <Dropdown
                options={config?.options}
                idKey={config?.optionIdKey}
                valueKey={config?.optionValueKey}
                selected={selectedMetric}
                onChange={onMetricChange}
                placeholder="Please select metric"
              />
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          (!!data?.length && !!chartOptions) && (
            <>
              <ContentContainer isBorder={config?.applyChartBorder}>
                <ChartScoreContainer isIconPresent={!!config?.icon} isBorder={config?.applyChartBorder} isMulti={!!config?.multi}>
                  <StatsIconContainer>
                    {config?.icon && <Icon name={config?.icon} alt={config?.icon} height="20" width="24" />}
                  </StatsIconContainer>
                  <ScoreText isIconPresent={!!config?.icon}>
                    {config?.currencyRequired
                      ? formatNumberThousandSeparated(
                        score?.value,
                        CURRENCY_SIGN_TO_KEY_MAP[currencySign]
                      )
                      : score?.value}
                    <br />
                    {config?.additionalText ? config.additionalText : ""}
                  </ScoreText>
                  <LabelText>
                    <>
                      {
                        (config?.parseDiffFromPrevious && !!score?.diff?.text) && (
                          <>
                            {
                              !!score?.diff?.text && (
                                <Description>
                                  {score?.diff?.icon && (
                                    <Icon
                                      name={score?.diff?.icon}
                                      alt={"diffIcon"}
                                      height="5"
                                      width="10"
                                      style={{
                                        marginRight: "0.25rem",
                                      }}
                                    />
                                  )
                                  }
                                  {"  "}
                                  {score?.diff?.text}
                                </Description>
                              )}
                          </>
                        )
                      }
                    </>
                    <>
                      {
                        (config?.scorePrefix) && (
                          `${config?.scorePrefix} ${selectedMetric?.display.startsWith(config?.scorePrefix)
                            ? selectedMetric?.display.split(" ").slice(1)
                            : selectedMetric?.display
                          }`
                        )
                      }
                    </>
                  </LabelText>
                </ChartScoreContainer>
                <ChartContainer>
                  {!!chartOptions && <Chart options={chartOptions} />}
                </ChartContainer>
              </ContentContainer>
              {
                config?.legends && config?.multi && (
                  <LegendsContainer>
                    {
                      config?.seriesDataMap.map((legend) => (
                        <Legend key={legend.display}>
                          <Marker color={legend.color} />
                          <Label>{legend.display}</Label>
                        </Legend>
                      ))
                    }
                  </LegendsContainer>
                )
              }
            </>
          )
        }
        {
          (!data?.length || !chartOptions) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </StatWithLineChartWidgetContainer >
  );
};

export default StatWithLineChartWidget;
