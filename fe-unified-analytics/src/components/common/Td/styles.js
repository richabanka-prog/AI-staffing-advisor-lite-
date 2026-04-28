import styled from "styled-components";

export const TdContainer = styled.td`
  padding: 16px 12px;
  border-right: 1px solid #edf2f7;
  border-bottom: 1px solid #edf2f7;
  font-size: 0.9rem;
  font-weight: 400;
  color: #374151;
  position: ${(props) => (props.isPinned ? "sticky" : "initial")};
  background-color: #ffffff;
  word-break: break-word;
`;
