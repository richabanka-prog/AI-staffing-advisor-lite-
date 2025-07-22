import styled from "styled-components";

export const LegendsContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 10rem;
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid #F1F1F1;
  padding-bottom: 0.6rem;
  width: 100%;
`
export const Title = styled.div`
  color: #8B8B8B;
  font-weight: 500;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  white-space: nowrap;
`
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`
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
`

export const EmptyContainer = styled.div`
  width: 100%;
  min-height: 10rem;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem;
  border-bottom: 1px solid #F1F1F1;
`

export const LabelText = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;