import styled from "styled-components";

export const CampaignMetricsWidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  width: 100%;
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
  flex-direction: column;
  gap: 3rem;
  flex: 1;
  padding: 1rem;
  justify-content: center;
`;
export const SpendContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
export const SpendValueContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const SpendValue = styled.h2`
  color: #1a202c;
  font-weight: 500;
  font-size: 2rem;
`;
export const DescText = styled.p`
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
`;
export const ImpactContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 3rem;
`;
export const Impact = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;
export const ImpactValue = styled.h2`
  color: #252f3f;
  font-weight: 600;
  font-size: 1.5rem;
`;
