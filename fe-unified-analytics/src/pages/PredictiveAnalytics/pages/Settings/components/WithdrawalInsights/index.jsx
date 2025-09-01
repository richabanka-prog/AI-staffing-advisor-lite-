import { useEffect, useState } from "react";

import {
  WithdrawalInsightsContainer,
  Text,
  SubText,
  TextContainer,
  InputContainer,
  Input,
} from "./styles";

const WithdrawalInsights = ({
  value,
  onChange
}) => {
  const [minimumWithdrawalRate, setWithdrawalRate] = useState(35);

  useEffect(() => {
    setWithdrawalRate(value?.minimumWithdrawalRate || 35)
  }, [value])

  return (
    <WithdrawalInsightsContainer>
      <TextContainer>
        <Text>Minimum withdrawal rate threshold</Text>
        <SubText>
          Orders with a withdrawal rate above this threshold will be flagged.
        </SubText>
      </TextContainer>
      <InputContainer>
        <Input
          type="number"
          min="0"
          max="100"
          value={minimumWithdrawalRate}
          onChange={(e) => onChange({ minimumWithdrawalRate: e.target.value })}
        />&nbsp;%
      </InputContainer>
    </WithdrawalInsightsContainer>
  );
}

export default WithdrawalInsights;