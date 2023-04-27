import styled from "styled-components";

export const BudgetSpendContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;
export const TextContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2.4rem;

    & > :first-child {
        width: 50%;
    }
    & > :nth-child(2) {
        width: 50%;
    }
`;
export const Text = styled.span`
    color: #252F3F;
    font-size: 0.8rem;
    font-weight: 500;
`;
export const ProgressBarContainer = styled.div`
    position: relative;
    width: 70%;
    align-self: flex-start;
    height: 3px;
    margin-left:12px;

    .base, .spent, .budget, .overspend {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: #F3F3F3;
    }
    .spent, .budget {
        background-color: #4350A5;
    }
    .overspend {
        background-color: #F14646;
    }
`;