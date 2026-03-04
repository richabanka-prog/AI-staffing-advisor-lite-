import styled from "styled-components";

export const PeriodOverPeriodWidgetContainer = styled.div`
  background-color: white;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  padding: 1rem 1.5rem;
  flex: 1;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const Body = styled.div`
  flex: 1;
`;

export const Legend = styled.span`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  width: max-content;

  div {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .l1 {
    width: 0.8rem;
    height: 0.8rem;
    border-radius: 50%;
    background-color: #249e97;
  }

  .l2 {
    width: 0.8rem;
    height: 0.8rem;
    border-radius: 50%;
    background-color: #3e5193;
  }
`;
export const LegendContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const DateRangeString = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;
  font-size: 0.9rem;
  color: var(--Gray-600, #475467);
  font-weight: 400;
`;

export const PeriodFilterString = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;
`;
