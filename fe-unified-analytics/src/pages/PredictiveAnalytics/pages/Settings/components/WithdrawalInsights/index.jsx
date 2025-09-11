import { useEffect, useState } from "react";

import {
  WithdrawalInsightsContainer,
  Section,
  Text,
  SubText,
  TextContainer,
  InputContainer,
  Input,
  ErrorBanner
} from "./styles";

import Icon from "../../../../../../components/common/Icon";

import { validateWithdrawalInsights } from "./helpers";

const WithdrawalInsights = ({
  value,
  onChange,
  onError
}) => {
  const [minimumWithdrawalRate, setWithdrawalRate] = useState(35);
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    setWithdrawalRate(value?.minimumWithdrawalRate || "")
  }, [value])

  useEffect(() => {
    setErrorMessage(validateWithdrawalInsights(minimumWithdrawalRate))
  }, [minimumWithdrawalRate, setErrorMessage])

  useEffect(() => {
    if (errorMessage) {
      onError(true)
    } else {
      onError(false)
    }
  }, [errorMessage])

  return (
    <WithdrawalInsightsContainer>
      {
        errorMessage && (
          <ErrorBanner>
            <Icon name="warning-filled-red" />
            {errorMessage?.message}
          </ErrorBanner>
        )
      }
      <Section>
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
      </Section>
    </WithdrawalInsightsContainer>
  );
}

export default WithdrawalInsights;