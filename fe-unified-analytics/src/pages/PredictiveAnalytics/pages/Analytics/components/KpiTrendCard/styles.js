import styled from "styled-components";

export const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;
  box-sizing: border-box;
  min-height: 140px;
  overflow: hidden;
`;

export const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const IconWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ $color }) => $color || "#475569"};

  svg {
    color: ${({ $color }) => $color || "#475569"};
  }

  svg path {
    fill: ${({ $color, $fillIcon }) => ($fillIcon ? `${$color} !important` : "inherit")};
  }
`;

export const Title = styled.div`
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #1a202c;
`;

export const Value = styled.div`
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: #1a202c;
  line-height: 1.2;
`;

// Unit label (e.g. "days") shown after the value — same typography as the value.
export const ValueUnit = styled.span`
  margin-left: 4px;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 22px;
  font-weight: 600;
  color: #1a202c;
  line-height: 1.2;
`;

export const ChangeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 12px;
  color: ${({ $direction }) =>
    $direction === "good" ? "#16a34a" : $direction === "bad" ? "#dc2626" : "#718096"};
`;

export const BenchmarkLine = styled.div`
  font-family: "SF Pro Text", "San Francisco", sans-serif;
  font-size: 12px;
  color: #718096;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const BenchmarkValue = styled.span`
  color: #1a202c;
  font-weight: 500;
`;

export const ChartContainer = styled.div`
  margin-top: auto;
  width: 100%;
  height: 48px;
`;

export const EmptyMsg = styled.div`
  color: #94a3b8;
  font-size: 12px;
  margin-top: auto;
`;
