import React, { useMemo, useState } from "react";

import {
  ClickApplyHireWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  EmptyContainer,
  LegendsContainer,
  Legend,
  LegendText,
  LegendBullet
} from "./styles";

import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";
import Tab from "../../../components/common/Tab";
import Title from "../../../components/common/Title";

import { constructChart, getLegends } from "./helpers";

const TAB_OPTIONS = [
  // { name: "Clicks vs Applies" },
  { name: "Applies vs Hires" }
];

const ClickApplyHireWidget = ({
  data,
  config,
  uiConfig,
}) => {
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0].name)

  const chartOptions = useMemo(() => {
    const labels = selectedTab.split(" vs ")
    return constructChart(data, config, labels, uiConfig);
  }, [data, config, uiConfig, selectedTab]);

  const legends = getLegends(selectedTab.split(" vs "), config)

  return (
    <ClickApplyHireWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {/* <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={(opt) => setSelectedTab(opt.name)}
        /> */}
        {
          !!config?.showTitle && <Title text={config?.title} />
        }
      </Header>
      {
        !!data?.length && (
          <ContentContainer screenWidth={uiConfig?.width}>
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
                            <Legend>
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
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </ClickApplyHireWidgetContainer>
  );
};

export default ClickApplyHireWidget;
