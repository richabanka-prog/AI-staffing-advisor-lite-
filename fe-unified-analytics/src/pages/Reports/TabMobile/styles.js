import styled from "styled-components";

export const TabDropdownButton = styled.button`
  width: 100%;
  padding: 1rem;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const TabDropdownButtonText = styled.span`
  color: var(--Neutral-800, #373f50);
  font-size: 1rem;
  font-style: normal;
  font-weight: 500;
`;

export const TabListContainer = styled.div`
  padding-top: 10%;
  padding-bottom: 10%;
`;
export const TabList = styled.div``;
export const TabListItem = styled.div`
  padding: 10px 8px;
  display: flex;
  justify-content: space-between;
  color: ${(props) =>
    props.isSelected
      ? "var(--Indigo-700, #303F9F)"
      : props.isDisabled
        ? "var(--Neutral-500, #929AAF)"
        : "#374151"};
  cursor: ${(props) => (props.isDisabled ? "not-allowed" : "pointer")};
`;


export const TabListItemTitleContainer = styled.div`
  display: flex;
`;


export const IconContainer = styled.span`
  position: relative;
`;

export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  padding: 1rem 1.2rem;
  z-index: 2;
  background-color: #ffffff;
  left: -3rem;
  width: 15rem;
  bottom: 2rem;
`;

export const Arrow = styled.div`
  position: absolute;
  top: -0.7rem;
  right: -1px;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;