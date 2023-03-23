import styled from 'styled-components';

export const Table = styled.table`
    border-collapse: collapse;
    width: 100%;

    thead {
        background-color: #F9FAFB;
        text-transform: capitalize;
    }

    td {
        border: 1px solid #EDF2F7;
        text-align: left;
        padding: 0.7rem 0.5rem;
        text-align: center;
    }

    .Table__title {
        color: #6B7280;
        font-size: 0.9rem;
        font-weight: 500;
    }
    .Table__text {
        color: #374151;
        font-size: 0.9rem;
        font-weight: 400;
    }
`;