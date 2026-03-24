import { useState, useEffect } from "react";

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
  ErrorBanner,
} from "./styles";

import Icon from "../../../../../../components/common/Icon";
import Checkbox from "../../../../../../components/common/Checkbox";

import { RISK_LABEL_MAP } from "../../../../constants";
import { validateQuickWinInsights } from "./helpers";

const QuickWinInsights = ({ value, onChange, onError }) => {
  const [errorMessage, setErrorMessage] = useState(null);
  const [quickWins, setQuickWins] = useState({
    fillProbabilityRequired: 90,
    maximumTimeToFill: 7,
    minimumPercentageOfJobs: 15,
    allowedRiskLevels: [],
  });

  useEffect(() => {
    setQuickWins((qw) => ({
      fillProbabilityRequired: value?.fillProbabilityRequired || "",
      maximumTimeToFill: value?.maximumTimeToFill || "",
      minimumPercentageOfJobs: value?.minimumPercentageOfJobs || "",
      allowedRiskLevels: value?.allowedRiskLevels || [],
    }));
  }, [value]);

  useEffect(() => {
    setErrorMessage(validateQuickWinInsights(quickWins));
  }, [JSON.stringify(quickWins), setErrorMessage]);

  useEffect(() => {
    if (errorMessage) {
      onError(true);
    } else {
      onError(false);
    }
  }, [errorMessage]);

  return (
    <QuickWinInsightsContainer>
      {errorMessage && (
        <ErrorBanner>
          <Icon name="warning-filled-red" />
          {errorMessage?.message}
        </ErrorBanner>
      )}
      <Section>
        <Text>Fill probability required for a order to be quick win</Text>
        <InputContainer>
          <Input
            type="number"
            step="1"
            min="0"
            max="100"
            value={quickWins?.fillProbabilityRequired}
            onChange={(e) => {
              onChange({
                ...quickWins,
                fillProbabilityRequired: e.target.value,
              });
            }}
          />
          &nbsp;%
        </InputContainer>
      </Section>
      <Section>
        <Text>Maximum time to fill</Text>
        <InputContainer>
          <Input
            type="number"
            min="0"
            max="100"
            value={quickWins?.maximumTimeToFill}
            onChange={(e) => {
              onChange({
                ...quickWins,
                maximumTimeToFill: e.target.value,
              });
            }}
          />
          &nbsp;days
        </InputContainer>
      </Section>
      <Section>
        <Text>Minimum percentage of orders must be quick wins for the client or cost center</Text>
        <InputContainer>
          <Input
            type="number"
            min="0"
            max="100"
            value={quickWins?.minimumPercentageOfJobs}
            onChange={(e) => {
              onChange({
                ...quickWins,
                minimumPercentageOfJobs: e.target.value,
              });
            }}
          />
          &nbsp;%
        </InputContainer>
      </Section>
      <RiskLevelContainer>
        <Title>Allowed risk level</Title>
        <SubTitle>
          Orders must fall into these selected risk categories to be considered quick wins.
        </SubTitle>
        <RiskLevelSelect>
          {Object.values(RISK_LABEL_MAP).map((risk) => (
            <Option key={risk.label}>
              <Checkbox
                checked={quickWins?.allowedRiskLevels?.includes(risk.label)}
                onClick={() => {
                  onChange({
                    ...quickWins,
                    allowedRiskLevels: quickWins?.allowedRiskLevels?.includes(risk.label)
                      ? quickWins?.allowedRiskLevels?.filter((item) => item !== risk.label)
                      : [...quickWins?.allowedRiskLevels, risk.label],
                  });
                }}
                onChange={() => {
                  onChange({
                    ...quickWins,
                    allowedRiskLevels: allowedRiskLevels?.includes(risk.label)
                      ? allowedRiskLevels?.filter((item) => item !== risk.label)
                      : [...allowedRiskLevels, risk.label],
                  });
                }}
              />
              <Label color={risk.color} bgColor={risk.bgColor}>
                {risk.label}
              </Label>
            </Option>
          ))}
        </RiskLevelSelect>
      </RiskLevelContainer>
    </QuickWinInsightsContainer>
  );
};

export default QuickWinInsights;
