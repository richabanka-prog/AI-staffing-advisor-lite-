// styles.js
import styled from "styled-components";

export const WidgetContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 0.8rem 1rem;
  background: #ffffff;
  height: 100%;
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

export const ContentContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
  align-items: center;
  gap: 2.5rem;
  justify-content: center;
  flex: 1;
`;

export const SubtitleContainer = styled.div`
  border-radius: 8px;
  border: 1px solid #1976D2;
  background: #F3F5FF;
  display: flex;
  padding: 16px;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  flex-shrink: 0;
  align-self: stretch;
`;

export const SubtitleText = styled.div`
  color: #6B7280;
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