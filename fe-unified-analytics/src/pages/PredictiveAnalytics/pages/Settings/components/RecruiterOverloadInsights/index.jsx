import { useEffect, useState } from "react";

import {
  RecruiterOverloadInsightsContainer,
  Section,
  Text,
  InputContainer,
  Input,
} from "./styles";

const RecruiterOverloadInsights = ({
  value,
  onChange
}) => {
  const [recruiterInsights, setRecruiterInsights] = useState({
    numberOfJobsToFlagPotentialOverload: 2,
    numberOfJobsRequiredForOverloadAnalysis: 20,
    minimumPercentageOfHighRisk: 50
  })

  useEffect(() => {
    setRecruiterInsights(ri => ({
      numberOfJobsToFlagPotentialOverload: value?.numberOfJobsToFlagPotentialOverload || ri?.numberOfJobsToFlagPotentialOverload,
      numberOfJobsRequiredForOverloadAnalysis: value?.numberOfJobsRequiredForOverloadAnalysis || ri?.numberOfJobsRequiredForOverloadAnalysis,
      minimumPercentageOfHighRisk: value?.minimumPercentageOfHighRisk || ri?.minimumPercentageOfHighRisk
    }))
  }, [value])

  return (
    <RecruiterOverloadInsightsContainer>
      <Section>
        <Text>Number of orders per recruiter to flag potential overload</Text>
        <InputContainer>
          <Input
            type="number"
            min="0"
            max="100"
            value={recruiterInsights?.numberOfJobsToFlagPotentialOverload}
            onChange={(e) => onChange({
              ...recruiterInsights,
              numberOfJobsToFlagPotentialOverload: e.target.value
            })}
          />&nbsp;x average number of orders
        </InputContainer>
      </Section>
      <Section>
        <Text>Minimum number of orders a recruiter must have for overload analysis</Text>
        <InputContainer>
          <Input
            type="number"
            min="0"
            max="100"
            value={recruiterInsights?.numberOfJobsRequiredForOverloadAnalysis}
            onChange={(e) => onChange({
              ...recruiterInsights,
              numberOfJobsRequiredForOverloadAnalysis: e.target.value
            })}
          />
        </InputContainer>
      </Section>
      <Section>
        <Text>Minimum percentage of very high/high risk orders</Text>
        <InputContainer>
          <Input
            type="number"
            min="0"
            max="100"
            value={recruiterInsights?.minimumPercentageOfHighRisk}
            onChange={(e) => onChange({
              ...recruiterInsights,
              minimumPercentageOfHighRisk: e.target.value
            })}
          />&nbsp;%
        </InputContainer>
      </Section>
    </RecruiterOverloadInsightsContainer>
  );
}

export default RecruiterOverloadInsights;