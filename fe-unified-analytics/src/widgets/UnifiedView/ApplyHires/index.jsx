import React, { useMemo, useState } from "react";

import {
  ApplyHiresWidgetContainer,
  Header,
  Body,
  ChartContainer,
  LegendsContainer,
  Legend,
  LegendText,
  LegendBullet
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChart, getLegends } from "./helpers";

const ApplyHiresWidget = ({
  data,
  config,
  uiConfig,
  onDownload
}) => {
  const chartOptions = useMemo(() => {
    return constructChart({ data, config, uiConfig });
  }, [data, config, uiConfig]);

  const legends = getLegends(config)

  return (
    <ApplyHiresWidgetContainer isEmpty={!data?.length}>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title} />
        }
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      {
        !!data?.length && !!chartOptions && (
          <Body screenWidth={uiConfig?.width}>
            {
              (!!chartOptions) && (
                <>
                  <ChartContainer>
                    <Chart options={chartOptions} />
                  </ChartContainer>
                  {
                    !!legends?.length && (
                      <LegendsContainer>
                        {
                          legends.map(legend => (
                            <Legend key={legend.name}>
                              <LegendBullet color={legend.color} />
                              <LegendText>{legend.name}</LegendText>
                            </Legend>
                          ))
                        }
                      </LegendsContainer>
                    )
                  }
                </>
              )
            }
          </Body>
        )
      }
      {
        (!data?.length || !chartOptions) && (
          <WidgetEmptyState />
        )
      }
    </ApplyHiresWidgetContainer>
  );
};

export default ApplyHiresWidget;
