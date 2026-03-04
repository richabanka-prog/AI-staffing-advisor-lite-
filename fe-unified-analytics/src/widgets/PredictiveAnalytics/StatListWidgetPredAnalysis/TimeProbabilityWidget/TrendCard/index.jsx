import React from "react";

import {
  TrendCardContainer,
  LeftSection,
  RightSection,
  Subheading,
  ValueRow,
  Value,
  ChangeContainer,
  ChangeText,
  ChartWrapper,
} from "./styles";

import Icon from "../../../../../components/common/Icon";
import Chart from "../../../../../components/common/Chart";

const TrendCard = ({
  subheading,
  value,
  change,
  chartOptions,
}) => {
  return (
    <TrendCardContainer>
      <LeftSection>
        <Subheading>{subheading}</Subheading>
        <ValueRow>
          <Value>{value}</Value>
          {change && (
            <ChangeContainer>
              <Icon name={change.icon} height="5" width="10" />
              <ChangeText>{change.value}</ChangeText>
            </ChangeContainer>
          )}
        </ValueRow>
      </LeftSection>
      <RightSection>
        {chartOptions && (
          <ChartWrapper>
            <Chart options={chartOptions} />
          </ChartWrapper>
        )}
      </RightSection>
    </TrendCardContainer>
  );
};

export default TrendCard;
