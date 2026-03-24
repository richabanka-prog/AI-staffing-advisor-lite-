// styles.js
import styled from "styled-components";

export const WidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
  border-left: ${(props) => (props.color ? `5px solid ${props.color}` : "none")};
  flex: 1;
`;

export const Header = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  justify-content: center;
  flex: 1;
  padding: 1rem;
`;

export const HeroText = styled.div`
  color: ${(props) => props.color || "#6b7280"};
  font-weight: 700;
  font-size: 1.2rem;
  text-align: center;
`;

export const SubtitleContainer = styled.div`
  border-radius: 8px;
  border: 1px solid #1976d2;
  background: #f3f5ff;
  display: flex;
  padding: 16px;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  flex-shrink: 0;
  align-self: stretch;
`;

export const SubtitleText = styled.div`
  color: #6b7280;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const Subtitle = styled.div`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
`;

export const InnerText = styled.p`
  color: #1a202c;
  font-weight: 700;
  font-size: 1.3rem;
  font-family: "San Francisco";
  text-align: center;
`;

export const SubInnerText = styled.p`
  color: #718096;
  font-size: 14px;
  font-weight: 400;
  white-space: nowrap;
  text-align: center;
`;
