import styled from "styled-components";

export const CampaignHistoryWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  width: 100%;
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
`;
export const ContentContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  /* justify-content: center; */
  flex: 1;
  padding: 2rem;
`;
export const LegendsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;
export const LegendText = styled.div`
  color: #475467;
  font-size: 0.9rem;
  font-weight: 400;
`;
export const ActiveContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 10rem;
`;
export const ActiveText = styled.p`
  color: #000000;
  font-size: 0.9rem;
  font-weight: 500;
`;
export const MonthText = styled.p`
  color: #374151;
  font-size: 0.9rem;
  font-weight: 500;
`;
export const CalendarContainer = styled.div`
  display: flex;
  gap: 0.7rem;
  overflow-x: auto;
  padding-bottom: 1rem;
`;
export const DayContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  align-items: center;
`;
export const Day = styled.p`
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const Date = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background-color: ${(props) =>
    props.type === "active" ? "#43A047" : props.type === "paused" ? "#718096" : "#FFFFFF"};
  color: ${(props) => (!props.type ? "#BABFC8" : "#FFFFFF")};
  font-size: 0.8rem;
  font-weight: 400;
`;
