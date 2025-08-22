import {
  WithdrawalInsightsContainer,
  Text,
  SubText,
  TextContainer,
  InputContainer,
  Input,
} from "./styles";

const WithdrawalInsights = () => {
  return (
    <WithdrawalInsightsContainer>
      <TextContainer>
        <Text>Minimum withdrawal rate threshold</Text>
        <SubText>
          Jobs with a withdrawal rate above this threshold will be flagged.
        </SubText>
      </TextContainer>
      <InputContainer>
        <Input type="number" min="0" max="100" />%
      </InputContainer>
    </WithdrawalInsightsContainer>
  );
}

export default WithdrawalInsights;