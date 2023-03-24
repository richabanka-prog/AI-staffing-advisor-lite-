import styled from 'styled-components';

export const Table = styled.div`
    overflow-x: scroll;
    width: 100%;

    table {
        border-collapse: collapse;
        width: 100%;
    }
    thead {
        background-color: #F9FAFB;
        text-transform: capitalize;
    }

    td {
        border: 1px solid #EDF2F7;
        text-align: left;
        padding: 0.7rem 0.5rem;
        text-align: center;
        min-width: 8rem;
    }

    thead tr > :first-child {
        background: #F9FAFB;
        position: sticky;
        z-index:3;
        left:0;
        top:0;
    }

    tbody tr > :first-child {
        background:#fff;
        position: sticky;
        z-index:1;
        left:0;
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