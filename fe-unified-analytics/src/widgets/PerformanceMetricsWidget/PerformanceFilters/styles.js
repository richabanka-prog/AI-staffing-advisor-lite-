import styled from 'styled-components';

export const PerformanceFiltersContainer = styled.div`
    display: flex;
    border-radius: 0.3rem;
    border: 1px solid #CBD5E0;
    margin-left: 2rem;
`;
export const Filter = styled.div`
  padding: 0.5rem 1rem;
  cursor: pointer;
   border-right: 1px solid #CBD5E0;
    background-color: ${props => props.active ? '#EDF2F7' : 'initial'};

    &:hover {
        background-color: #EDF2F7;
    }

    &:last-child {
        border-right: none;
    }
`;
export const Text = styled.span`
    color: #4B5563;
    font-weight: 500;
    font-size: 0.9rem;
`;