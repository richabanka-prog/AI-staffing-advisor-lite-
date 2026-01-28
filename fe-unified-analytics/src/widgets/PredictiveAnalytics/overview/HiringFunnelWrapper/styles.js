import styled from "styled-components";

export const WrapperContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  width: 100%;
  border: 1px solid #E2E8F0;
`;


export const HeaderSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #E2E8F0;
  width: 100%;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
`;

export const HeaderTitle = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #3D4759;
`;

export const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

