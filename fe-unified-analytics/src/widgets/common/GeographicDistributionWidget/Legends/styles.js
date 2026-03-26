import styled from "styled-components";

export const LegendsContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 10rem;
  max-height: 16rem;
  overflow-y: auto;
  padding-right: 0.6rem;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f1f1f1;
  padding-bottom: 0.6rem;
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 2;
  width: 100%;
`;
export const Title = styled.div`
  color: #8b8b8b;
  font-weight: 500;
  font-size: 0.7rem;
  letter-spacing: 1px;
  word-break: break-word;
  text-transform: lowercase;

  &:first-letter {
    text-transform: uppercase;
  }
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  padding-top: 0.6rem;
  padding-bottom: 0.6rem;
`;
export const Footer = styled.div`
  display: flex;
  width: 100%;
  position: sticky;
  bottom: 0;
  background-color: white;
  z-index: 2;
  width: 100%;
  padding-top: 0.6rem;

  .LabelText {
    font-weight: 600;
  }
`;

export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 10rem;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
