import styled from "styled-components";

export const SelectViewContainer = styled.div`
  position: relative;
`
export const LabelContainer = styled.div`
  background: #314874;
  border-radius: 1rem;
  padding: 0.4rem 0.6rem;
  cursor: pointer;
  color: #FFFFFF;
  font-size: 0.8rem;
  font-weight: 400;
  display: flex;
  align-items: center;
  gap: 0.6rem;

  .SelectView__arrow {
    transform: ${props => props.isOpen ? "rotate(90deg)" : "rotate(270deg)"};
  }
`
export const ContentContainer = styled.div`
  position: absolute;
  left: 0;
  top: calc(100% + 0.4rem);
  background-color: #FFFFFF;
  box-shadow: 0px 4px 6px 0px #0000000D;
  box-shadow: 0px 10px 15px 0px #0000001A;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  min-width: 40vw;
  padding: 1.2rem;
  gap: 1rem;
  z-index: 2;

  .SelectView__button {
    padding: 0.4rem 0.6rem;
  }

  .SelectView__SearchBox {
    flex: 1;
  }
`
export const EmptyContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 20rem;
`
export const Header = styled.div`
  display: flex;
  gap: 1rem;
`
export const TabsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: #ffffff;
  align-items: center;

  a {
    text-decoration: none;
  }
`;
export const ViewsContainer = styled.div`
  max-height: 40vh;
  overflow: auto;
`
