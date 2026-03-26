import styled from "styled-components";

export const CardContainer = styled.div`
  background: #ffffff;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  /* min-width: 300px; */
  cursor: pointer;
  transition: all 0.1s ease-in-out;
  margin: 4px;

  &:hover {
    border: 1px solid #e2e8f0;
    transform: scale(1.01);
    box-shadow: 0 5px 10px rgba(16, 30, 54, 0.04);
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 0.8rem;
  background: ${({ bgColor }) => bgColor};
`;
export const Tag = styled.div`
  display: inline-block;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ bgColor }) => bgColor};
  color: ${({ color }) => color};
  white-space: nowrap;
`;
export const SubtitleContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const Title = styled.span`
  font-size: 18px;
  font-weight: 600;
  color: #3d4759;
`;
export const Description = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #3d4759;
`;
export const LabelsContainer = styled.div`
  display: flex;
  /* gap: 1rem; */
`;
export const Label = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 1rem;

  &:first-child {
    border-right: 1px solid #e2e8f0;
  }
`;
export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const Action = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #e3f2fd91;
  padding: 0.5rem 1rem;
  border-radius: 8px;
`;
