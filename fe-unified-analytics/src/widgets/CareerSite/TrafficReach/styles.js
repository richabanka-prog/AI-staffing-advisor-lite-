import styled from "styled-components";

export const TrafficAndReachContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  padding: 1rem 1.5rem;
  gap: ${(props) => (props.isEmpty ? "0" : "2rem")};
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  flex: 1;
  padding-left: 1rem;
`;
export const StatsContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding-left: 1rem;
  justify-content: center;
`;
export const StatValue = styled.h2`
  font-size: 2rem;
  font-weight: 500;
  color: #512da8;
`;
export const StatLabel = styled.p`
  font-size: 0.8rem;
  font-weight: 500;
  color: #161E2E;
  text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  }
`;
export const StatDescriptionContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;
export const StatDescriptionText = styled.p`
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const ChartContainer = styled.div`
  flex: 4;
  display: block;
`;
