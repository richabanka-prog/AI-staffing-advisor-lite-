import styled from "styled-components";

export const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 20px;
  flex: 1;
`;

export const Label = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #718096;
  line-height: 1.2;
`;

export const ValueText = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #1a202c;
  line-height: 1.2;
`;

export const Divider = styled.div`
  height: 1px;
`;

const BANDWIDTH_BG = {
  overloaded: "#FFEBEE",
  optimal: "#E8F5E9",
  underutilized: "#EFF3F8",
  "under-utilized": "#EFF3F8",
  stretched: "#FFF3E0",
};

const BANDWIDTH_FG = {
  overloaded: "#D32F2F",
  optimal: "#388E3C",
  underutilized: "#3D4759",
  "under-utilized": "#3D4759",
  stretched: "#F57C00",
};

export const BandwidthStrip = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 500;
  background: ${({ $status }) => BANDWIDTH_BG[$status] || "#F3F4F6"};
  color: ${({ $status }) => BANDWIDTH_FG[$status] || "#4B5563"};
`;

export const StripText = styled.span`
  text-transform: capitalize;
`;

export const EmptyMsg = styled.div`
  color: #94a3b8;
  font-size: 13px;
  padding: 16px 20px;
`;
