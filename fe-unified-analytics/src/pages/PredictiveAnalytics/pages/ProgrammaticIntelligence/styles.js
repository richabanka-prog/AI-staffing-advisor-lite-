import styled from "styled-components";

export const ProgrammaticIntelligenceContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
`;

export const ProgrammaticIntelligenceHeader = styled.div`
  padding: 1.5rem 2rem;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  flex-shrink: 0;
`;

export const ProgrammaticIntelligenceTitle = styled.h1`
  font-size: 24px;
  font-weight: 600;
  color: #1a202c;
  margin: 0 0 0.5rem 0;
  font-family: "San Francisco";
`;

export const ProgrammaticIntelligenceSubtitle = styled.p`
  font-size: 14px;
  color: #718096;
  margin: 0;
  font-family: "San Francisco";
`;

export const ProgrammaticIntelligenceContent = styled.div`
  flex: 1;
  padding: 1rem 1rem 4rem 1rem;
  overflow-y: auto;
  background: #f8f9fa;
  min-height: auto;
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const MetricCard = styled.div`
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
`;

export const MetricValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #303f9f;
  margin-bottom: 0.5rem;
  font-family: "San Francisco";
`;

export const MetricLabel = styled.div`
  font-size: 14px;
  color: #64748b;
  margin-bottom: 0.75rem;
  font-family: "San Francisco";
`;

export const MetricChange = styled.div`
  font-size: 11px;
  font-weight: 500;
  color: ${(props) => (props.positive ? "#10B981" : props.negative ? "#EF4444" : "#64748B")};
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-family: "San Francisco";
`;

export const WidgetsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

export const WidgetCard = styled.div`
  background: white;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const WidgetHeader = styled.div`
  padding: 1rem 1.5rem;
  background: #f8f9fa;
  border-bottom: 1px solid #e2e8f0;
  font-size: 16px;
  font-weight: 600;
  color: #303f9f;
  font-family: "San Francisco";
`;

export const WidgetContent = styled.div`
  padding: 1.5rem;
  flex: 1;
  overflow-y: auto;
  height: 100%;
`;

export const TriggerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 0.5rem;
`;

export const TriggerCard = styled.div`
  padding: 0.75rem;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(48, 63, 159, 0.1);
    transform: translateY(-1px);
    border-color: #303f9f;
  }
`;

export const TriggerStatus = styled.div`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${(props) => {
    switch (props.status) {
      case "active":
        return "#F0F9FF";
      case "pending":
        return "#F8F9FA";
      case "monitoring":
        return "#DBEAFE";
      default:
        return "#F1F5F9";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "active":
        return "#10B981";
      case "pending":
        return "#F59E0B";
      case "monitoring":
        return "#1E40AF";
      default:
        return "#64748B";
    }
  }};
`;

export const TriggerPriority = styled.div`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${(props) => {
    switch (props.priority) {
      case "high":
        return "#F0F9FF";
      case "medium":
        return "#F8F9FA";
      case "low":
        return "#F1F5F9";
      default:
        return "#F1F5F9";
    }
  }};
  color: ${(props) => {
    switch (props.priority) {
      case "high":
        return "#EF4444";
      case "medium":
        return "#F59E0B";
      case "low":
        return "#10B981";
      default:
        return "#64748B";
    }
  }};
`;

export const TriggerType = styled.div`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${(props) => {
    switch (props.type) {
      case "automated":
        return "#F0F9FF";
      case "manual":
        return "#F8F9FA";
      default:
        return "#F1F5F9";
    }
  }};
  color: ${(props) => {
    switch (props.type) {
      case "automated":
        return "#1E40AF";
      case "manual":
        return "#F59E0B";
      default:
        return "#64748B";
    }
  }};
  border: ${(props) => {
    switch (props.type) {
      case "automated":
        return "1px solid #DBEAFE";
      case "manual":
        return "1px solid #E2E8F0";
      default:
        return "1px solid #E2E8F0";
    }
  }};
`;

export const CampaignGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const CampaignCard = styled.div`
  padding: 0.5rem;
  background: #f8f9fa;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: #f1f5f9;
    border-color: #303f9f;
  }
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const FilterLabel = styled.label`
  font-size: 12px;
  font-weight: 500;
  color: #718096;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const FilterSelect = styled.select`
  padding: 0.5rem 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  font-size: 14px;
  color: #2d3748;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #303f9f;
    box-shadow: 0 0 0 3px rgba(48, 63, 159, 0.1);
  }
`;

export const ActionButton = styled.button`
  padding: 0.5rem 0.75rem;
  border: none;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s ease;
  background: ${(props) => {
    if (props.disabled) return "#F1F5F9";
    switch (props.priority) {
      case "high":
        return "#EF4444";
      case "medium":
        return "#F59E0B";
      case "low":
        return "#10B981";
      default:
        return "#303F9F";
    }
  }};
  color: ${(props) => (props.disabled ? "#94A3B8" : "white")};

  &:hover {
    opacity: ${(props) => (props.disabled ? 1 : 0.9)};
    transform: ${(props) => (props.disabled ? "none" : "translateY(-1px)")};
  }
`;

export const StatusBadge = styled.div`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${(props) => {
    switch (props.status) {
      case "active":
        return "#F0F9FF";
      case "paused":
        return "#F1F5F9";
      case "completed":
        return "#DBEAFE";
      default:
        return "#F1F5F9";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "active":
        return "#10B981";
      case "paused":
        return "#EF4444";
      case "completed":
        return "#1E40AF";
      default:
        return "#64748B";
    }
  }};
`;

export const PerformanceIndicator = styled.div`
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${(props) => {
    switch (props.performance) {
      case "excellent":
        return "#F0F9FF";
      case "good":
        return "#DBEAFE";
      case "poor":
        return "#F1F5F9";
      default:
        return "#F1F5F9";
    }
  }};
  color: ${(props) => {
    switch (props.performance) {
      case "excellent":
        return "#10B981";
      case "good":
        return "#1E40AF";
      case "poor":
        return "#EF4444";
      default:
        return "#64748B";
    }
  }};
`;
