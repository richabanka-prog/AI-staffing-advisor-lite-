import { useMemo, useState } from "react";

import {
  SupplyDemandWidgetContainer,
  Header,
  Body,
  StatsContainer,
  ChartContainer,
  Label,
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import Stat from "./Stat";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChartOptions } from "./helpers";
import { formatDiff } from "../../../utils/formatters";
import Mixpanel from "../../../services/MixPanel";

const SupplyDemandWidget = ({
  data,
  config,
  onDownload,
}) => {
  const [isRatioChecked, toggleRatio] = useState(false);

  const chartOptions = useMemo(() => {
    return constructChartOptions(data, config, isRatioChecked);
  }, [data, config, isRatioChecked]);

  const currentMonthDemand = data?.length ? Math.floor(data.at(-1)[config?.demandKey]) : 0;
  const currentMonthSupply = data?.length ? Math.floor(data.at(-1)[config?.supplyKey]) : 0;

  const previousMonthDemand = data?.length > 1 ? Math.floor(data.at(-2)[config?.demandKey]) : 0;
  const previousMonthSupply = data?.length > 1 ? Math.floor(data.at(-2)[config?.supplyKey]) : 0;

  const supplyDiff = (() => {
    if (previousMonthSupply === 0) {
      return "";
    }

    const change = ((currentMonthSupply - previousMonthSupply) / previousMonthSupply) * 100;

    return formatDiff({
      diff: Number(change.toFixed(2)),
      type: "normal",
    });
  })()

  const demandDiff = (() => {
    if (previousMonthDemand === 0) {
      return "";
    }

    const change =
      ((currentMonthDemand - previousMonthDemand) / previousMonthDemand) * 100;

    return formatDiff({
      diff: Number(change.toFixed(2)),
      type: "normal",
    });
  })()

  const isDataValid = (() => {
    return !!data?.length && !!currentMonthSupply && !!currentMonthDemand && !!supplyDiff && !!demandDiff;
  })();

  return (
    <SupplyDemandWidgetContainer>
      <Header>
        {config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          isDataValid && (
            <StatsContainer>
              <Stat
                icon="demand"
                title="Supply"
                count={currentMonthSupply}
                label="Profiles"
                diffIcon={supplyDiff?.icon}
                description={supplyDiff?.text}
              />
              <Stat
                icon="peopleGroup"
                title="Demand"
                count={currentMonthDemand}
                label="Job postings"
                diffIcon={demandDiff?.icon}
                bgColor="#64B5F6"
                description={demandDiff?.text}
              />
            </StatsContainer>
          )
        }
        {
          (!!chartOptions && !!data?.length) && (
            <ChartContainer>
              {
                !!config?.plotRatio && !!chartOptions && !!data?.length && (
                  <Label>
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        toggleRatio(e.target.checked);
                        Mixpanel.trackEvent("Market Insights Widget Action", {
                          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
                          [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                          [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: e.target.checked ? "Selected" : "Unselected",
                        });
                      }}
                    />
                    Plot Supply/Demand ratio
                  </Label>
                )
              }
              {!!chartOptions && <Chart options={chartOptions} />}
            </ChartContainer>
          )
        }
        {
          (!chartOptions || !data?.length) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </SupplyDemandWidgetContainer>
  );
};

export default SupplyDemandWidget;
