import styled from "styled-components";

export const ProgressBarListContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const StatContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
`;
export const LabelContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const LabelText = styled.p`
  margin: 0;
  color: ${(props) => (props.isValue ? "#1A202C" : "#718096")};
  font-size: 12px;
  line-height: 18px;
  font-weight: ${(props) => (props.isValue ? 600 : 400)};
`;
