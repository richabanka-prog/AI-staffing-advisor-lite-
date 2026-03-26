import styled from "styled-components";

export const CardContainer = styled.div`
  display: grid;
  flex-direction: column;
  gap: 32px;
  align-items: start;
  padding: 20px 24px;
  flex: 1;
  // min-height: 200px;
  border-right: 1px solid #f1f5f9;
  background-color: ${(props) => props.backgroundColor || "transparent"};

  &:last-child {
    border-right: none;
  }
`;

export const TopSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  min-height: 70px;
`;

export const BottomSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  gap: 4px;
`;

export const ValueWrapper = styled.div`
  display: flex;
  align-items: flex-end;
  min-height: 28px;
  width: 100%;
`;

export const SubtextWrapper = styled.div`
  display: flex;
  align-items: center;
  min-height: 20px;
  width: 100%;
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

export const Title = styled.h4`
  color: #3d4759;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.6;
  font-family: "San Francisco", sans-serif;
`;

export const Value = styled.h2`
  color: #1a202c;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  line-height: 1.6;
  font-family: "San Francisco", sans-serif;
`;

export const SubtextContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const Subtext = styled.span`
  color: #718096;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.6;
  font-family: "San Francisco", sans-serif;
`;
