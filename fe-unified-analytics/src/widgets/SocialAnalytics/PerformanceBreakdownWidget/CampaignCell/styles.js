import styled from 'styled-components';

export const CampaignCellContainer = styled.div`
  display: flex;
  align-items: center;
  min-width: 400px;
`;

export const CampaignCellText = styled.div`
  overflow: hidden;
   color: var(--secondary-main, #3D5AFE);
   text-overflow: ellipsis;
   font-size: 14px;
   font-style: normal;
   font-weight: 500;
   line-height: 20px;
`;