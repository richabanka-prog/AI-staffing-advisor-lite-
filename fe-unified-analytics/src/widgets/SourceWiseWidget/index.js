import React, { useMemo, useCallback, useState, useEffect } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  SourceWiseContainer,
  HeaderContainer,
  EmptyContainer,
  LegendsContainer,
  LegendContainer,
  Legend,
  Text,
  Link,
} from "./styles";

import Title from "../../components/common/Title";
import Tooltip from "../../components/common/Tooltip";
import EmptyText from "../../components/common/EmptyText";
import Dropdown from "../../components/common/Dropdown";
import DetailedInsights from "../../components/common/DetailedInsights";

import { parseMetrics, constructChartOptions } from "./helpers";
import { getCurrencyKey } from "../../utils/helpers"

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: "0",
  right: 0,
  maxHeight: "50vh",
  minWidth: "10rem",
  overflow: "hidden scroll"
};

const CUSTOM_OPTION_STYLE = {
  minWidth: "10rem",
  maxWidth: "14rem",
  width: "100%",
};

const SourceWiseWidget = ({ data, config, onViewMore }) => {
  const [filter, setFilter] = useState(null);

  const chartData = useMemo(() => {
    if (!!data?.length && !!filter) {
      const metrics = parseMetrics(data, filter.targetKey, filter.valueKey, config?.dateKey);
      const currencyKey = getCurrencyKey(data);
      const options = constructChartOptions(metrics, currencyKey, filter.display);
      const legends = metrics.map((metric) => ({
        name: metric.source,
        color: metric.color,
      }));
      return { options, legends };
    }

    return null;
  }, [data, filter, config?.dateKey]);

  const getTrimmedText = useCallback((text) => {
    if (text) {
      return text.length > 15 ? `${text.substring(0, 15).trim()}...` : text;
    }
    return "";
  }, []);

  const onFilterChange = (option) => {
    setFilter(option);
  };

  useEffect(() => {
    if (config?.options?.length && !filter) {
      setFilter(config?.options[0]);
    }
  }, [config?.options, filter]);

  return (
    <SourceWiseContainer>
      <HeaderContainer>
        {
          config?.showTitle && <Title text={config.title} />
        }
        {
          !!config?.optionSelection && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.options}
              selected={filter}
              onChange={onFilterChange}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              customOptionStyle={CUSTOM_OPTION_STYLE}
            />
          )
        }
        <LegendsContainer>
          {
            chartData?.legends?.map((legend) => (
              <LegendContainer key={legend.name}>
                <Legend legend={legend.color} />
                <Tooltip text={legend.name}>
                  <Text>{getTrimmedText(legend.name)}</Text>
                </Tooltip>
              </LegendContainer>
            ))
          }
          {
            config?.viewMore && !!chartData && !!data?.length && (
              <Link onClick={() => onViewMore("sourceWise")}>
                <DetailedInsights />
              </Link>
            )
          }
        </LegendsContainer>
      </HeaderContainer>
      {!chartData && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      {!!chartData?.options && (
        <HighchartsReact highcharts={Highcharts} options={chartData.options} />
      )}
    </SourceWiseContainer>
  );
};

export default SourceWiseWidget;
