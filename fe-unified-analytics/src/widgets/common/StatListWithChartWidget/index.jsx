import { useMemo } from "react";

import {
  StatListWithChartWidgetContainer,
  Header,
  StatsContainer,
  Body,
  Row
} from "./styles";

import Title from "../../../components/common/Title";
import StatsCard from "../../../components/common/StatsCard";
import Chart from "../../../components/common/Chart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Download from "../../../components/common/WidgetDownload";

import { parseData } from "./helpers";

const StatListWithChartWidget = ({
  data,
  config,
  onDownload
}) => {
  const breakdownData = useMemo(() => {
    return parseData(data, config);
  }, [data, config]);

  const orientation = config?.orientation || "horizontal";

  const isDescriptionRequired = Boolean(config?.dataMap?.[0]?.diffKey || !!config?.prevCurrentKey);

  return (
    <StatListWithChartWidgetContainer isEmpty={!breakdownData?.length}>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          !!onDownload && (
            <Download onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          !!breakdownData?.length && (
            <>
              {
                breakdownData.map((item, index) => (
                  <Row key={item.title}>
                    <StatsContainer
                      orientation={orientation}
                      isDescriptionRequired={isDescriptionRequired}
                    >
                      <StatsCard
                        icon={item.icon}
                        title={item.title}
                        value={item.value}
                        actualValue={item.actualValue}
                        description={item.diff?.text}
                        key={index}
                        diffIcon={item.diff?.icon || null}
                        iconHeight={config?.iconHeight}
                        iconWidth={config?.iconWidth}
                        titleAtTop
                        showActualValueOnHover={true}
                      />
                    </StatsContainer>
                    <Chart options={item.chart} />
                  </Row>
                ))
              }
            </>
          )
        }
        {
          !breakdownData?.length && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </StatListWithChartWidgetContainer>
  );
};

export default StatListWithChartWidget;