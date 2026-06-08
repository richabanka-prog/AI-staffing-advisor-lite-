import styled, { keyframes } from "styled-components";

// Left-to-right shimmer sweep for skeleton loaders.
const shimmer = keyframes`
  0% { background-position: -468px 0; }
  100% { background-position: 468px 0; }
`;

export const ViewWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  padding-bottom: 132px;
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

// Shown above the (default) funnel when the recommend API returns is_achievable=false — the
// chosen time-to-fill target is too aggressive for the current funnel.
export const UnachievableBanner = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: #ffebee;
  color: #3d4759;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.4;
  margin-bottom: 12px;
  border: 1px solid #ef9a9a;
  margin-left: 20px;
  margin-right: 20px;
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

// Label "Reduce time to fill to" + numeric "D" box share one row (box right-aligned),
// with the slider on its own row below (Figma).
export const LabelRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  max-width: 500px;
`;

export const SliderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const SliderWrap = styled.div`
  flex: 1;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SliderTrack = styled.input`
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 4px;
  /* Filled portion (left of thumb) is indigo; remainder is the grey base. The
     fill percentage is supplied inline as --fill from sliderValue/sliderMax. */
  background: linear-gradient(
    to right,
    #303f9f 0,
    #303f9f var(--fill, 100%),
    #e2e8f0 var(--fill, 100%),
    #e2e8f0 100%
  );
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
    /* Hide the default number-input spinners. */
    -moz-appearance: textfield;
    appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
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
  border-radius: 4px;
  padding: 8px 16px;
  /* Text is body1Medium (14/500) per Figma. */
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  align-self: flex-start;

  &:hover {
    background: ${({ disabled }) => (disabled ? "#E2E8F0" : "#283593")};
  }
`;

// Shown beside "Apply change" once a what-if change has been applied. White CTA,
// body1Medium (14/500), #3D4759 — resets the page to its default (pre-apply) state.
export const RestoreButton = styled.button`
  background: #ffffff;
  color: #3d4759;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  align-self: flex-start;

  &:hover {
    background: #f7fafc;
  }
`;

// Holds Apply + Restore side by side.
export const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

// Relative wrapper around the stage-label grid + chart so a SINGLE set of vertical
// dividers (DividerOverlay) can span both and stay perfectly aligned. 20px side
// padding matches both the grid row and the chart holder, so the overlay's i/N
// lines sit on the grid column boundaries AND the chart plot.
export const FunnelArea = styled.div`
  position: relative;
`;

export const DividerOverlay = styled.div`
  position: absolute;
  top: 0;
  bottom: 16px;
  left: 20px;
  right: 20px;
  pointer-events: none;
  z-index: 1;
`;

export const DividerLine = styled.span`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: #e2e8f0;
  left: ${({ $left }) => $left}%;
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
`;

export const FunnelStageLabel = styled.div`
  /* subtitle2Medium (16/500), text.darker */
  font-size: 16px;
  color: #1a202c;
  font-weight: 500;
  line-height: 20px;
  /* Reserve two lines so stages whose label wraps (e.g. "Fit for Role/Screenings
     Initiated") keep their value row aligned with the single-line columns. */
  min-height: 40px;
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

// Animated shimmer line for table-cell skeletons (keeps row height stable while loading
// instead of collapsing to a single "Loading…" line).
export const ShimmerLine = styled.div`
  height: ${({ $h }) => $h || 12}px;
  width: ${({ $w }) => $w || "80%"};
  border-radius: 6px;
  background: linear-gradient(90deg, #eef2ff 25%, #e2e8f0 50%, #eef2ff 75%);
  background-size: 936px 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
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

// Connected segmented control: one rounded #CBD5E0-bordered container split into
// two halves; the active half is filled #EFF3F8.
export const Pills = styled.div`
  display: inline-flex;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  overflow: hidden;
`;

export const Pill = styled.button`
  border: none;
  background: ${({ $active }) => ($active ? "#EFF3F8" : "#ffffff")};
  color: ${({ $active }) => ($active ? "#1a202c" : "#475569")};
  font-size: 13px;
  font-weight: 500;
  padding: 6px 16px;
  cursor: pointer;
  font-family: inherit;

  & + & {
    border-left: 1px solid #cbd5e0;
  }
`;

export const TableScroll = styled.div`
  padding: 12px 20px 0;
  overflow: auto;
`;

export const Table = styled.table`
  width: 100%;
  /* separate (not collapse) so border-radius actually renders; overflow:hidden clips the
     rounded corners. border-spacing:0 keeps cells flush. */
  border-collapse: separate;
  border-spacing: 0;
  font-size: 13px;
  border: 1px solid #e8eaee;
  border-radius: 8px;
  overflow: hidden;

  /* Last body row has no bottom border, so the table's own rounded bottom border is the only
     line — no double line where the table meets the pagination footer below. */
  tbody tr:last-child td {
    border-bottom: none;
  }
`;

export const Th = styled.th`
  text-align: left;
  padding: 12px;
  /* body1Medium (14/500), text #3D4759 */
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
  border-bottom: 1px solid #e8eaee;
  white-space: nowrap;
`;

export const Td = styled.td`
  padding: 12px;
  font-size: 13px;
  color: #1a202c;
  border-bottom: 1px solid #e8eaee;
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

// Two-line column header: bold "Order" over a muted "Order category • Order ID" subline.
export const ThSub = styled.div`
  font-size: 11px;
  font-weight: 400;
  color: #94a3b8;
  margin-top: 2px;
`;

// Order cell: order title over "category • id [copy]".
export const OrderTitle = styled.div`
  font-weight: 500;
  color: #1a202c;
  /* Order titles can be long — cap at 180px and ellipsize; full title shown in a tooltip. */
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const OrderMetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #94a3b8;
  margin-top: 2px;
`;

export const CopyIconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  color: #94a3b8;
  line-height: 0;

  &:hover {
    color: #303f9f;
  }
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 12px 20px;
  /* No top border — the rounded table above already closes itself, so a divider here would
     read as a double line between the table and the pagination row. */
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
