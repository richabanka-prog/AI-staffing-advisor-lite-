import { useEffect, useState } from "react";

import {
  RiskInsightsContainer,
  Text,
  Input,
  InputContainer,
} from "./styles";

const RiskInsights = ({
  value,
  onChange
}) => {
  const [minimumPercentageOfHighRisk, setMinPercentageOfJobs] = useState(50);

  useEffect(() => {
    setMinPercentageOfJobs(value?.minimumPercentageOfHighRisk || 50)
  }, [value])

  return (
    <RiskInsightsContainer>
      <Text>Minimum percentage of very high/high risk orders</Text>
      <InputContainer>
        <Input
          type="number"
          min="0"
          max="100"
          value={minimumPercentageOfHighRisk}
          onChange={(e) => {
            onChange({ minimumPercentageOfHighRisk: e.target.value })
          }}
        />&nbsp;%
      </InputContainer>
    </RiskInsightsContainer>
  );
}

export default RiskInsights;