import {
  RiskInsightsContainer,
  Text,
  Input,
  InputContainer,
} from "./styles";

const RiskInsights = () => {
  return (
    <RiskInsightsContainer>
      <Text>Minimum percentage of very high/high risk jobs</Text>
      <InputContainer>
        <Input type="number" min="0" max="100" />%
      </InputContainer>
    </RiskInsightsContainer>
  );
}

export default RiskInsights;