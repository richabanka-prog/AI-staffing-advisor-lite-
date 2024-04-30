import styled from "styled-components";

export const HiringGapsContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  flex: 1;
`;

export const EntityHeading = styled.p`
  margin: 0;
  color: var(--Plain-Gray-700, #374151);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const EntityCount = styled.p`
  margin: 0;
  color: var(--Cool-Gray-800, #2d3748);
  font-size: 20px;
  font-weight: 600;
  line-height: 30px;
`;

export const BottomText = styled.p`
  margin: 0;
  color: var(--gray-text-03, #718096);
  font-size: 12px;
  font-weight: 400;
  line-height: 20px;
  margin-top: 0.75rem;
`;

export const ProgressBar = styled.progress`
  margin-bottom: 2.5rem;
  margin-top: 0.75rem;
  height: 0.75rem;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;

  &::-webkit-progress-bar {
    background-color: #f0f0f0;
    border-radius: 10px;
  }

  &::-webkit-progress-value {
    border-radius: 4px 0px 0px 4px;
    background: #04A;  }
`;
