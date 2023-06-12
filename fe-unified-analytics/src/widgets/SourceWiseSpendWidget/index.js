import React, { useMemo, useCallback } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  SourceWiseSpendContainer,
  HeaderContainer,
  EmptyContainer,
  LegendsContainer,
  LegendContainer,
  Legend,
  Text,
} from "./styles";
import { parseSpends, constructChartOptions, getCurrencyKey } from "./helpers";

import Title from "../../components/common/Title";
import Tooltip from "../../components/common/Tooltip";
import EmptyText from "../../components/common/EmptyText";

const SourceWiseSpend = ({ data }) => {
  const chartData = useMemo(() => {
    if (!!data?.length) {
      const spendData = parseSpends(data);
      const currencyKey = getCurrencyKey(data);
      const options = constructChartOptions(spendData, currencyKey);
      const legends = spendData.map((spend) => ({
        name: spend.publisher,
        color: spend.color,
      }));
      return { options, legends };
    }

    return null;
  }, [data]);

  const getTrimmedText = useCallback((text) => {
    if (text) {
      return text.length > 15 ? `${text.substring(0, 15).trim()}...` : text;
    }
    return "";
  }, []);

  return (
    <SourceWiseSpendContainer>
      <HeaderContainer>
        <Title text="Publisher-wise distribution on cumulative spend" />
        <LegendsContainer>
          {chartData?.legends?.map((legend) => (
            <LegendContainer key={legend.name}>
              <Legend legend={legend.color} />
              <Tooltip text={legend.name} position="bottom">
                <Text>{getTrimmedText(legend.name)}</Text>
              </Tooltip>
            </LegendContainer>
          ))}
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
    </SourceWiseSpendContainer>
  );
};

export default SourceWiseSpend;
