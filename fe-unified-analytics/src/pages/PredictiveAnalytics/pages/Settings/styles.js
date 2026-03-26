import styled from "styled-components";
import { ButtonContainer } from "../../../../components/common/Button/styles";

export const SettingsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: calc(100vh - 3.5rem);
  padding-bottom: 1.5rem;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  color: #3d4759;
`;
export const Subtitle = styled.p`
  font-size: 14px;
  color: #3d4759;
`;
export const BackContainer = styled.div`
  display: flex;
  align-items: center;
  align-self: baseline;
  gap: 0.5rem;
  cursor: pointer;
`;
export const BackText = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #303f9f;
`;
export const Nav = styled.div`
  display: flex;
  flex-direction: column;
`;
export const NavItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #3d4759;
  padding: 0.8rem 1.2rem;
  border-radius: 0.5rem;
  min-width: 12rem;
  background: ${({ selected }) => (selected ? "#E4E8FF" : "transparent")};

  &:hover {
    background: #e4e8ff;
  }
`;
export const Body = styled.div`
  display: flex;
  gap: 1rem;
  flex: 1;
  height: 100%;
  overflow: auto;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  min-height: 60vh;
`;
export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  height: 100%;
  overflow: auto;
  padding-bottom: 1.5rem;
`;
export const Section = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #718096;
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.2rem;
  white-space: nowrap;
  padding: 1rem 0;
`;
export const Line = styled.div`
  width: 100%;
  height: 1px;
  background: #cbd5e0;
`;
export const SettingsCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 24px;
`;

export const SettingsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export const SettingsTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const SettingsDescription = styled.p`
  font-size: 14px;
  color: #718096;
  margin: 0 0 24px 0;
  line-height: 1.5;
`;

export const CollapseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  color: #718096;

  &:hover {
    background-color: #f7fafc;
  }
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2rem 3rem;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;

  ${ButtonContainer} {
    padding: 0.3rem 0.5rem;
  }
`;
export const FooterText = styled.p`
  color: #3d4759;
  font-weight: 400;
  font-size: 0.9rem;
`;
export const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
