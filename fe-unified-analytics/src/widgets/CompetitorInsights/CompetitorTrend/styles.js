import styled from "styled-components";
import { Option } from "../../../components/common/Tab/styles";
import { LegendsContainer } from "../../common/PieChartWidget/styles";

export const CompetitorTrendWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1rem")};
  flex: 1;
  height: 100%;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #e2e8f0;
  padding-right: 1.5rem;

  ${Option} {
    padding: 0.8rem 1rem;
  }
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const ToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  cursor: pointer;

  img {
    width: 1rem;
    height: 1rem;
  }
`;
export const ToggleText = styled.p`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  }
`;
export const Body = styled.div`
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
`;
