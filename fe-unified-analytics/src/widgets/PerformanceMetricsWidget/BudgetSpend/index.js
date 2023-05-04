import React, { useMemo } from "react";

import {
  BudgetSpendContainer,
  TextContainer,
  Text,
  ProgressBarContainer,
} from "./styles";

import { formatNumber } from "../../../utils/helpers";

const BudgetSpend = ({ budget, spend }) => {
  const progressBar = useMemo(() => {
    const percent = parseInt((spend / budget) * 100);
    if (percent <= 100) {
      return (
        <ProgressBarContainer>
          <div className="base" />
          <div className="spent" style={{ width: `${percent}%` }} />
        </ProgressBarContainer>
      );
    }
    const budgetWidth = parseInt((budget / (budget + spend)) * 100);
    const spendWidth = parseInt((spend / (budget + spend)) * 100);
    return (
      <ProgressBarContainer>
        <div className="budget" style={{ width: `${budgetWidth}%` }} />
        <div
          className="overspend"
          style={{ width: `${spendWidth}%`, left: `${budgetWidth}%` }}
        />
      </ProgressBarContainer>
    );
  }, [budget, spend]);

  const getBudgetToDisplay = (budget) => {
    if (budget === null || budget === undefined || budget === 0) {
      return "N/A";
    }

    return `$${formatNumber(budget)}`;
  };

  return (
    <BudgetSpendContainer>
      <TextContainer>
        <Text>{`$${formatNumber(spend)}`}</Text>
        <Text>{getBudgetToDisplay(budget)}</Text>
      </TextContainer>
      {progressBar}
    </BudgetSpendContainer>
  );
};

export default BudgetSpend;
