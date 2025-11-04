import styled from "styled-components";
import { Option } from "../../../components/common/Tab/styles";
import { LegendsContainer } from "../../common/PiechartWithLegendsWidget/styles";
import { Text } from "../../../components/common/Title/styles";
import { DropdownContainer } from "../../../components/common/Dropdown/styles";

export const CompetitorTrendWidgetContainer = styled.div`
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1rem"};
  flex: 1;
  height: 100%;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #E2E8F0;
  padding-right: 2.5rem;

  ${Option} {
    padding: 0.8rem 1rem;
  }

  ${Text} {
    display: none;
  }
`
export const ToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  cursor: pointer;

  img {
    width: 1rem;
    height: 1rem;
  }
`
export const ToggleText = styled.p`
  color: #3D4759;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: capitalize;
`
export const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
  justify-content: center;
  gap: 1rem;
  padding: 0.8rem 1rem;

  ${LegendsContainer} {
    flex: 0 1 auto;
  }

  ${DropdownContainer} {
    display: none;
  }
`