import { useMemo } from "react";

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
  onDownload
}) => {
  const chartOptions = useMemo(() => {
    return constructChart({ data, config });
  }, [data, config]);

  const legends = getLegends({ data, config })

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
      <Body>
        {
          (!!data?.length && !!chartOptions) && (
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
        {
          (!data?.length || !chartOptions) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </ApplyHiresWidgetContainer>
  );
};

export default ApplyHiresWidget;
