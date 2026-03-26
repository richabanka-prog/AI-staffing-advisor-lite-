import styled from "styled-components";

export const WeekSelectionContainer = styled.div`
  border-radius: 0.6rem;
  background-color: #ffffff;
  min-height: 32vh;
  width: 18vw;
  display: flex;
  flex-direction: column;
  cursor: default;
  box-shadow: 0px 4px 6px 0px #0000001a;
  box-shadow: 0px 2px 4px 0px #0000000f;
  border: 1px solid #ced4da;

  .Close_Icon {
    width: 1rem;
    height: 1rem;
    cursor: pointer;

    &:hover {
      transform: scale(1.1);
    }
  }
`;
export const Body = styled.div`
  min-height: 20vh;
  padding: 1rem 0;
  padding-top: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;
export const Options = styled.div`
  padding: 0;
  max-height: 17rem;
  overflow: scroll;
`;
export const CheckboxContainer = styled.div`
  padding: 0.4rem 1.2rem;
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  font-weight: 400;
  color: #252f3f;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};

  &:hover {
    background-color: #edf2f7;
  }
`;
export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`;
export const Title = styled.p`
  color: #374151;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const Text = styled.p`
  color: #a0aec0;
  font-size: 0.75rem;
  font-weight: 400;
`;
export const EmptySearchResult = styled.p`
  padding: 0.5rem;
  height: 7rem;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #9fa6b2;
`;
export const Footer = styled.div`
  padding: 1rem;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};

  &:hover {
    background-color: #f9fafb;
  }
`;
export const Submit = styled.span`
  font-size: 0.9rem;
  font-weight: 500;
  color: #3f51b5;
`;
