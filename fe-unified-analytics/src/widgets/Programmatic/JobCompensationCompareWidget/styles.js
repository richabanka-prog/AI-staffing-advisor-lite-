import styled from "styled-components";

export const JobCompensationCompareContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: #ffffff;
  padding: 1rem 1.5rem;
  flex: 1;
  height: 100%;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Body = styled.div`
  flex: 1;
  height: 100%;
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
`;

export const LegendsContainer = styled.div`
  display: flex;
  margin-bottom: 0.75rem;
  padding-left: 1rem;
  padding-right: 1rem;
  width: 100%;
  overflow: scroll;

  .legend-div {
    display: flex;
    align-items: center;
    margin-right: 0.9rem;
  }

  .legend-row {
    display: flex;
    gap: 1rem;
    width: 100%;
  }

  .legend-color-span {
    width: 10px;
    height: 4px;
    display: block;
  }

  .legend-text {
    margin-left: 0.5rem;
    color: #475467;
    font-size: 0.9rem;
    font-style: normal;
    font-weight: 400;
    white-space: nowrap;
    overflow-x: scroll;
    word-break: break-all;
  }
`;

export const SubText = styled.p`
  color: #6b7280;
  font-size: 1rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  margin-top: 0.6rem;
  white-space: nowrap;
  overflow-x: scroll;
  overflow-y: hidden;
  word-break: break-all;
`;
