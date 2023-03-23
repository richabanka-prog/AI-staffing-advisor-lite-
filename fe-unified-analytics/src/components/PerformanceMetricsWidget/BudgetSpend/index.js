import React, { useMemo } from 'react';

import { BudgetSpendContainer, TextContainer, Text, ProgressBar, ProgressBarContainer } from './styles';

const BudgetSpend = ({ budget, spend }) => {
    const progressBar = useMemo(() => {
        const percent = parseInt((spend / budget) * 100);
        if (percent <= 100) {
            return (
                <ProgressBarContainer>
                    <div className="base" />
                    <div className="spent" style={{ width: `${percent}%` }} />
                </ProgressBarContainer>
            )
        }
        const budgetWidth = parseInt((budget / (budget + spend)) * 100);
        const spendWidth = parseInt((spend / (budget + spend)) * 100);
        return (
            <ProgressBarContainer>
                <div className="budget" style={{ width: `${budgetWidth}%` }} />
                <div className="overspend" style={{ width: `${spendWidth}%`, left: `${budgetWidth}%` }} />
            </ProgressBarContainer>
        )
    }, [budget, spend]);
    return (
        <BudgetSpendContainer>
            <TextContainer>
                <Text>{`$${spend}K`}</Text>
                <Text>{`$${budget}K`}</Text>
            </TextContainer>
            {progressBar}
        </BudgetSpendContainer>
    );
}

export default BudgetSpend;