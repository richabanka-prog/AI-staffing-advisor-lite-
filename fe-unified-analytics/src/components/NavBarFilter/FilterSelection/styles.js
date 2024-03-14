import styled from "styled-components";

export const FilterSelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  max-width: 16rem;
  min-width: 15rem;
  border-top: 1px solid #E2E6F1;
  border-right: 1px solid #E2E6F1;
  padding: 1rem 0.8rem;
  padding-bottom: 0;

  &:last-child {
    border-right: none;
  }
`
export const Title = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: #929AAF;
  text-transform: uppercase;
`
export const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`
export const OptionListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  max-height: 25vh;
  overflow: auto;
`
export const Option = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  align-self: stretch;
  padding: 0.25rem 0.75rem;
  cursor: pointer;
  background-color: ${(props) =>
    props.isSelected ? "rgba(170, 178, 232, 0.50);" : "initial"};
  border-radius: ${(props) => (props.isSelected ? "0.25rem" : "0")};
  /* overflow: hidden; */
  text-overflow: ellipsis;
  /* display: -webkit-box; */
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;
  min-width: 13rem;

  &:hover {
    background-color: rgba(170, 178, 232, 0.50);
    border-radius: 0.25rem;
  }
`
export const Label = styled.span`
  color: #373F50;
  font-weight: 500;
  font-size: 0.9rem;
`;
export const EmptyContainer = styled.div`
  height: 25vh;
  display: flex;
  align-items: center;
  justify-content: center;
`
