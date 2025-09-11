import { useEffect, useState } from "react";

import {
  RiskInsightsContainer,
  Section,
  Text,
  Input,
  InputContainer,
  ErrorBanner
} from "./styles";

import Icon from "../../../../../../components/common/Icon";

import { validateRiskInsights } from "./helpers";

const RiskInsights = ({
  value,
  onChange,
  onError
}) => {
  const [minimumPercentageOfHighRisk, setMinPercentageOfJobs] = useState(50);
  const [errorMessage, setErrorMessage] = useState(null)

  useEffect(() => {
    setMinPercentageOfJobs(value?.minimumPercentageOfHighRisk || "")
  }, [value])

  useEffect(() => {
    setErrorMessage(validateRiskInsights(minimumPercentageOfHighRisk))
  }, [minimumPercentageOfHighRisk, setErrorMessage])

  useEffect(() => {
    if (errorMessage) {
      onError(true)
    } else {
      onError(false)
    }
  }, [errorMessage])

  return (
    <RiskInsightsContainer>
      {
        errorMessage && (
          <ErrorBanner>
            <Icon name="warning-filled-red" />
            {errorMessage?.message}
          </ErrorBanner>
        )
      }
      <Section>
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
      </Section>
    </RiskInsightsContainer>
  );
}

export default RiskInsights;