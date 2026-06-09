import styled from "styled-components";

export const BarContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 32px;
  font-family: "San Francisco", sans-serif;
  width: 100%;
  flex-wrap: wrap;
`;

export const Section = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

export const IconWrap = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const LabelGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  min-width: 0;
`;

export const Label = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #475569;
  text-decoration: underline dotted #cbd5e0;
  text-underline-offset: 4px;
  cursor: default;
  white-space: nowrap;
`;

export const ValueLink = styled.button`
  background: transparent;
  border: none;
  padding: 0;
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  color: #1a202c;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: #303f9f;
  }
`;

export const Suffix = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #475569;
`;

export const AnalyticsLink = styled.button`
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #303f9f;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  white-space: nowrap;
  padding: 4px 6px;
  border-radius: 4px;

  &:hover {
    background: #eef2ff;
  }
`;
