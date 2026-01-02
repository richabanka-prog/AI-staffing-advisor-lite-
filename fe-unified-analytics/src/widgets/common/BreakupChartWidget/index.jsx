import {
  BreakupChartWidgetContainer,
  Body,
  Header,
} from "./styles";

import Title from "../../../components/common/Title";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { parseData } from "./helpers";

const LEGENDS = ["0%", "100%"];

const BreakupChartWidget = ({
  data,
  config,
  onDownload,
}) => {
  const breakupData = parseData(data, config);

  return (
    <BreakupChartWidgetContainer isEmpty={!data?.length}>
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
          (!!data?.length && !!breakupData?.length) && (
            <HorizontalBreakupChart
              breakup={breakupData}
              colors={config.colors}
              legends={LEGENDS}
              horizontalBreakupChartContainerStyle={{ paddingTop: "6rem", width: "100%" }}
            />
          )
        }
        {
          (!data?.length || !breakupData?.length) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </BreakupChartWidgetContainer>
  );
};

export default BreakupChartWidget;
