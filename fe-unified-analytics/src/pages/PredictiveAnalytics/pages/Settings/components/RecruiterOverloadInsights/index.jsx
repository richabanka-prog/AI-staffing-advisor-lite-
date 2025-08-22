import {
  RecruiterOverloadInsightsContainer,
  Section,
  Text,
  InputContainer,
  Input,
} from "./styles";

const RecruiterOverloadInsights = () => {
  return (
    <RecruiterOverloadInsightsContainer>
      <Section>
        <Text>Number of jobs per recruiter to flag potential overload</Text>
        <InputContainer>
          <Input type="number" min="0" max="100" />x average number of orders
        </InputContainer>
      </Section>
      <Section>
        <Text>Minimum number of jobs a recruiter must have for overload analysis</Text>
        <InputContainer>
          <Input type="number" min="0" max="100" />
        </InputContainer>
      </Section>
      <Section>
        <Text>Minimum percentage of very high/high risk jobs</Text>
        <InputContainer>
          <Input type="number" min="0" max="100" />%
        </InputContainer>
      </Section>
    </RecruiterOverloadInsightsContainer>
  );
}

export default RecruiterOverloadInsights;