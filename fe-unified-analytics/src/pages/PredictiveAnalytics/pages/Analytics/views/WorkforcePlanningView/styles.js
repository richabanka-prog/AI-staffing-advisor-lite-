import styled from "styled-components";

export const ViewWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  padding-bottom: 84px;
  font-family: "SF Pro Text", "San Francisco", sans-serif;
`;

export const InfoBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  background: #eef2ff;
  color: #3d4759;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
`;

export const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: visible;
`;

// Horizontal rule separating the What-if Simulation block from the Current Funnel
// State block inside the single combined card (Figma "Line 61").
export const Divider = styled.div`
  height: 1px;
  background: #e2e8f0;
  margin: 4px 20px 16px;
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 20px;
`;

export const HeaderIconWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
  color: #ffffff;
  flex-shrink: 0;
`;

export const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const CardTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1a202c;
`;

export const CardSubtitle = styled.div`
  font-size: 12px;
  color: #718096;
`;

export const CardBody = styled.div`
  padding: 0 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Label = styled.div`
  font-size: 13px;
  color: #475569;
  font-weight: 500;
`;

export const SliderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const SliderWrap = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SliderTrack = styled.input`
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 4px;
  background: #e2e8f0;
  border-radius: 2px;
  cursor: pointer;
  outline: none;

  &::-webkit-slider-thumb {
    appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #303f9f;
    cursor: pointer;
  }
  &::-moz-range-thumb {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #303f9f;
    cursor: pointer;
    border: none;
  }
`;

export const SliderEnds = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #94a3b8;
`;

export const NumberInput = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 6px 12px;
  background: #ffffff;
  min-width: 96px;

  input {
    border: none;
    outline: none;
    width: 60px;
    font-size: 14px;
    font-family: inherit;
    color: #1a202c;
  }
  span {
    font-size: 13px;
    color: #94a3b8;
  }
`;

export const ApplyButton = styled.button`
  background: ${({ disabled }) => (disabled ? "#E2E8F0" : "#303f9f")};
  color: ${({ disabled }) => (disabled ? "#94A3B8" : "#ffffff")};
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  font-family: inherit;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  align-self: flex-start;

  &:hover {
    background: ${({ disabled }) => (disabled ? "#E2E8F0" : "#283593")};
  }
`;

export const FunnelStagesRow = styled.div`
  display: grid;
  grid-template-columns: ${({ $count }) => `repeat(${$count || 1}, 1fr)`};
  gap: 0;
  padding: 16px 20px 0;
`;

export const FunnelStageCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 0 12px;
  border-right: 1px solid #e2e8f0;

  &:last-child {
    border-right: none;
  }
`;

export const FunnelStageLabel = styled.div`
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
  line-height: 16px;
  /* Reserve two lines so stages whose label wraps (e.g. "Fit for Role/Screenings
     Initiated") keep their value row aligned with the single-line columns. */
  min-height: 32px;
`;

export const FunnelStageValueRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
`;

export const FunnelStageValue = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #1a202c;
`;

export const FunnelStageDrop = styled.span`
  font-size: 11px;
  color: #dc2626;
`;

// "+N needed" bump shown above a stage after the what-if prediction loads.
export const FunnelStageBump = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: #303f9f;
`;

// --- What-if prediction loading state (frame 178:31119) -------------------------
export const FunnelLoadingOverlay = styled.div`
  position: relative;
`;

export const FunnelLoadingCenter = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  pointer-events: none;
`;

export const CraftingText = styled.div`
  font-size: 16px;
  font-weight: 600;
  background: linear-gradient(115.64deg, #1976d2 -35.94%, #283593 30.57%, #ec407a 168.42%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

export const SkeletonBar = styled.div`
  height: ${({ $h }) => $h || 10}px;
  width: ${({ $w }) => $w || "60%"};
  border-radius: 6px;
  background: #eef2ff;
`;

export const FunnelChartHolder = styled.div`
  padding: 0 20px 16px;
  min-height: 236px;
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 12px;
  color: #475569;
  padding: 0 20px 16px;
`;

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const LegendDot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 2px;
  background: ${({ $color }) => $color || "#cbd5e0"};
`;

export const TableHeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px 0;
  flex-wrap: wrap;
`;

export const TableTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #1a202c;
`;

export const Pills = styled.div`
  display: inline-flex;
  gap: 4px;
`;

export const Pill = styled.button`
  border: 1px solid #e2e8f0;
  background: ${({ $active }) => ($active ? "#3F51B5" : "#ffffff")};
  color: ${({ $active }) => ($active ? "#ffffff" : "#475569")};
  font-size: 12px;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 999px;
  cursor: pointer;
  font-family: inherit;
`;

export const TableScroll = styled.div`
  padding: 12px 20px 0;
  overflow: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
`;

export const Th = styled.th`
  text-align: left;
  padding: 12px 8px;
  font-size: 13px;
  font-weight: 400;
  color: #718096;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
`;

export const Td = styled.td`
  padding: 12px 8px;
  font-size: 13px;
  color: #1a202c;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
  white-space: nowrap;
`;

export const Avatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #c5cae9;
  color: #303f9f;
  font-size: 11px;
  font-weight: 600;
  margin-right: 8px;
`;

export const RecruiterCell = styled.div`
  display: flex;
  align-items: center;
`;

export const SuggestionCell = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #475569;
`;

const BANDWIDTH_BG = {
  overloaded: "#FFEBEE",
  optimal: "#E8F5E9",
  underutilized: "#EFF3F8",
  stretched: "#FFF3E0",
};
const BANDWIDTH_FG = {
  overloaded: "#D32F2F",
  optimal: "#388E3C",
  underutilized: "#3D4759",
  stretched: "#F57C00",
};

export const BandwidthChip = styled.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-transform: capitalize;
  background: ${({ $status }) => BANDWIDTH_BG[$status] || "#E2E8F0"};
  color: ${({ $status }) => BANDWIDTH_FG[$status] || "#475569"};
`;

export const BandwidthChangeCell = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 12px 20px;
  border-top: 1px solid #e2e8f0;
  font-size: 12px;
  color: #475569;
`;

export const PageBtn = styled.button`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #475569;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.4 : 1)};
`;

export const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 6px 12px;
  background: #ffffff;
  flex: 1;
  max-width: 360px;
`;

export const SearchInput = styled.input`
  border: none;
  outline: none;
  font-size: 13px;
  font-family: inherit;
  color: #1a202c;
  background: transparent;
  flex: 1;

  ::placeholder {
    color: #94a3b8;
  }
`;

export const Dropdown = styled.select`
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 6px 12px;
  font-size: 13px;
  font-family: inherit;
  color: #1a202c;
  background: #ffffff;
  cursor: pointer;
`;
