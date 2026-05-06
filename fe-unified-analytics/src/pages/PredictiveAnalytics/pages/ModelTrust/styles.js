import styled from "styled-components";

export const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000;
  padding: 2rem;
`;

export const PopupContainer = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-width: 1000px;
  max-height: 90vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8f9fa;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #718096;
  transition: all 0.15s ease;

  &:hover {
    background: #e2e8f0;
    color: #2d3748;
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #1a202c;
  flex: 1;
`;

export const TrustScoreBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #48bb78;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.875rem;
`;

export const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
`;

export const Section = styled.div`
  margin-bottom: 3rem;
`;

export const SectionTitle = styled.h2`
  color: #1a202c;
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  border-bottom: 2px solid #e2e8f0;
  padding-bottom: 0.5rem;
`;

export const SubSectionTitle = styled.h3`
  color: #2d3748;
  font-size: 1.125rem;
  font-weight: 600;
  margin: 1.5rem 0 0.5rem 0;
  display: flex;
  align-items: center;
`;

export const MetricGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin: 1rem 0;
`;

export const MetricCard = styled.div`
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.15s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

export const MetricTitle = styled.h4`
  color: #2d3748;
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
`;

export const MetricValue = styled.div`
  color: #48bb78;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

export const MetricDescription = styled.div`
  color: #718096;
  font-size: 0.875rem;
  line-height: 1.4;
`;

export const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-left: 0.5rem;
  background: ${(props) => {
    switch (props.status) {
      case "excellent":
        return "#C6F6D5";
      case "good":
        return "#BEE3F8";
      case "warning":
        return "#FED7AA";
      case "critical":
        return "#FEB2B2";
      default:
        return "#E2E8F0";
    }
  }};
  color: ${(props) => {
    switch (props.status) {
      case "excellent":
        return "#22543D";
      case "good":
        return "#2A4365";
      case "warning":
        return "#C05621";
      case "critical":
        return "#C53030";
      default:
        return "#4A5568";
    }
  }};
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
  font-size: 0.875rem;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  th,
  td {
    padding: 1rem;
    text-align: left;
    border-bottom: 1px solid #e2e8f0;
  }

  th {
    background: #f7fafc;
    font-weight: 600;
    color: #2d3748;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  td {
    color: #4a5568;
  }

  tbody tr:hover {
    background: #f7fafc;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

export const List = styled.ul`
  color: #4a5568;
  line-height: 1.6;
  margin: 1rem 0;
  padding-left: 1.5rem;

  li {
    margin-bottom: 0.75rem;
  }
`;

export const ChecklistItem = styled.li`
  list-style: none;
  position: relative;
  padding-left: 2rem;
  margin-bottom: 0.75rem;

  &:before {
    content: "${(props) =>
      props.type === "success" ? "✅" : props.type === "warning" ? "⚠️" : "•"}";
    position: absolute;
    left: 0;
    font-size: 1rem;
  }
`;

export const ImageContainer = styled.div`
  margin: 1.5rem 0;
  text-align: center;

  img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    border: 1px solid #e2e8f0;
  }
`;

export const ImageCaption = styled.div`
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #718096;
  font-style: italic;
`;
