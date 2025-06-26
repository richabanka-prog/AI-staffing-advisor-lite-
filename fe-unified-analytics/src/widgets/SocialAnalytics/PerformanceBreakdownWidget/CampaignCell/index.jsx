import React from 'react'
import { CampaignCellContainer, CampaignCellText } from './styles';

const CampaignCell = ({value}) => {
  return (
    <CampaignCellContainer>
      <CampaignCellText>{value}</CampaignCellText>
    </CampaignCellContainer>
  )
}

export default CampaignCell