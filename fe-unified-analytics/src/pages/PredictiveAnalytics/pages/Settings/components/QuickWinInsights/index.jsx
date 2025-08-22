import {
  QuickWinInsightsContainer,
  Section,
  Text,
  InputContainer,
  Input,
  RiskLevelContainer,
  Title,
  SubTitle,
  RiskLevelSelect,
  Option,
  Label,
} from "./styles";

import Checkbox from "../../../../../../components/common/Checkbox";

import { RISK_LABEL_MAP } from "../../../../constants";

const QuickWinInsights = () => {
  return (
    <QuickWinInsightsContainer>
      <Section>
        <Text>Fill probability required for a job to be quick win</Text>
        <InputContainer>
          <Input type="number" min="0" max="100" />%
        </InputContainer>
      </Section>
      <Section>
        <Text>Maximum time to fill</Text>
        <InputContainer>
          <Input type="number" min="0" max="100" />days
        </InputContainer>
      </Section>
      <Section>
        <Text>Minimum percentage of jobs must be quick wins for the client or cost center</Text>
        <InputContainer>
          <Input type="number" min="0" max="100" />%
        </InputContainer>
      </Section>
      <RiskLevelContainer>
        <Title>Allowed risk level</Title>
        <SubTitle>Jobs must fall into these selected risk categories to be considered quick wins.</SubTitle>
        <RiskLevelSelect>
          {
            Object.values(RISK_LABEL_MAP).map((risk) => (
              <Option key={risk.label}>
                <Checkbox />
                <Label
                  color={risk.color}
                  bgColor={risk.bgColor}
                >
                  {risk.label}
                </Label>
              </Option>
            ))
          }
        </RiskLevelSelect>
      </RiskLevelContainer>
    </QuickWinInsightsContainer>
  );
}

export default QuickWinInsights;