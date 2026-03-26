import styled from "styled-components";
import { Header as MultiselectHeader } from "../../../../../../components/common/Multiselect/styles";

export const TopEntityContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;

  ${MultiselectHeader} {
    display: none;
  }

  .EntityMultiSelect {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    z-index: 1000;
  }
`;
export const Title = styled.h3`
  font-size: 12px;
  font-weight: 500;
  color: #3d4759;
`;
export const Body = styled.div`
  display: flex;
  border: 1px solid #e2e8f0;
  border-radius: 0.8rem;
`;
export const EmptyContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 15vh;
`;
export const SectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
`;
export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0.5rem;
  flex: 1;
  height: 100%;
`;
export const Option = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  color: #3d4759;
  font-weight: 400;
  font-size: 0.9rem;
  padding: 0.7rem 1rem;
  border-radius: 0.3rem;
  width: 100%;
`;
export const OrderNo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 0.5rem;
  border-radius: 50%;
  background: #e2e8f0;
  font-size: 1rem;
  font-weight: 600;
  color: #2d3748;
  height: 2rem;
  width: 2rem;
`;
