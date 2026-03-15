import styled from "styled-components";

export const FilterPanelContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 36rem;
  min-width: 36rem;
  max-width: 36rem;
  z-index: 10;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  box-shadow: 0px 4px 6px 0px #0000001a, 0px 2px 4px 0px #0000000f;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
`;

export const PanelBody = styled.div`
  display: flex;
  flex-direction: row;
  padding: 0 12px;
`;

export const PanelFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid #e5e7eb;
  background-color: #fafafa;
  border-radius: 0 0 0.5rem 0.5rem;
`;

export const FooterButton = styled.button`
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 0.3rem;
  cursor: pointer;
  border: 1px solid #d1d5db;
  background-color: #fff;
  color: #374151;

  &:hover:not(:disabled) {
    background-color: #f9fafb;
  }
`;

export const ApplyButton = styled(FooterButton)`
  background-color: #283593;
  border-color: #283593;
  color: #fff;

  &:hover:not(:disabled) {
    background-color: #3949a3;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
