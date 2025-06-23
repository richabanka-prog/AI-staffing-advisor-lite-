import styled from "styled-components";

export const StatListWithIconWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: ${props => props.isEmpty ? "0" : "1.4rem"};
  padding: 20px 24px;
  height: 100%;
`;
export const Header = styled.div``;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: ${(props) =>
    props.orientation === "horizontal" ? "row" : "column"};
  gap: ${(props) => (props.isDescriptionRequired ? "1.5rem" : "1.3rem")};
  flex: 1;
  overflow-y: scroll;
  padding-left: 1rem;
`;

export const StatCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
`;
export const StatTitle = styled.h4`
  color: #374151;
  font-size: 0.9rem;
  font-weight: 500;
  width: auto;
`;

export const Value = styled.h2`
  color: #3D4759;
  font-size: 1.1rem;
  font-weight: 700;
  width: auto;
`;
export const Description = styled.h4`
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  width: auto;
`;
export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  top: 2rem;
  left: 1rem;
  /* width: 22rem; */
  padding: 0.5rem 1rem;
  z-index: 2;
  background-color: #ffffff;
`;
export const Arrow = styled.div`
  position: absolute;
  top: 1.4rem;
  right: 0;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;