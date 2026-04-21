import styled from "styled-components";

export const CopilotPromptsContainer = styled.div`
  width: 100%;
  padding: 0.75rem 0 0.5rem;
  background: #f4f5f7;
`;

export const List = styled.div`
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.15rem;
  scrollbar-width: thin;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #d0d5dd;
    border-radius: 4px;
  }
`;

export const PromptChip = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  padding: 0.5rem 0.8rem;
  border: none;
  border-radius: 100px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  color: #3d5afe;
  background: linear-gradient(
    118.26deg,
    rgba(67, 165, 255, 0.13) 4.44%,
    rgba(79, 110, 255, 0.13) 36.11%,
    rgba(255, 117, 255, 0.13) 101.74%
  );
  box-shadow: 0 1px 2px rgba(63, 81, 181, 0.06);
  transition:
    box-shadow 0.2s ease,
    transform 0.15s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(63, 81, 181, 0.12);
    transform: scale(1.02);
  }

  &:active {
    transform: translateY(0);
  }

  &:focus-visible {
    outline: 2px solid #5c6bc0;
    outline-offset: 2px;
  }
`;

export const IconWrap = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  color: #5c6bc0;
`;
