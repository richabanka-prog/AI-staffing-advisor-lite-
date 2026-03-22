import styled from "styled-components";

export const TableHeaderTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  text-align: ${(props) => props.align || "right"};
`;

export const TableHeaderTitleText = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

export const TableHeaderSubText = styled.div`
  color: var(--gray-text-04, #3d4759);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;
