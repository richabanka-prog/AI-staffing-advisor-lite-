import styled from "styled-components";

export const Container = styled.div`
  background: #ffffff;
  border-radius: 8px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  .talent-pool-modal {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const Badge = styled.span`
  background-color: ${(props) => {
    switch (props.variant) {
      case "critical":
        return "#FFEBEE";
      case "medium":
        return "#FFF3E0";
      default:
        return "#E2E8F0";
    }
  }};
  color: ${(props) => {
    switch (props.variant) {
      case "critical":
        return "#D32F2F";
      case "medium":
        return "#F57C00";
      default:
        return "#3D4759";
    }
  }};
  padding: 4px 12px;
  border-radius: 100px;
  font-weight: 500;
  font-size: 10px;
  line-height: 1.6;
`;

export const UpdatesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const UpdateItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

export const UpdateHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
`;

export const UpdateText = styled.p`
  font-weight: 400;
  font-size: 14px;
  line-height: 1.5;
  color: #3d4759;
  margin: 0;
  flex: 1;
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e2e8f0;
  margin: 0;
  width: 100%;
`;

export const ActionButton = styled.button`
  background: transparent;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 4px 12px;
  font-weight: 500;
  font-size: 14px;
  line-height: 1.5;
  color: #3d4759;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  align-self: baseline;

  &:hover {
    background: #f7fafc;
  }
`;
