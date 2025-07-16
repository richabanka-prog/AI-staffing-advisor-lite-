import React from 'react'
import { CampaignCellContainer } from './styles';

const CampaignCell = ({value}) => {
  return (
    <CampaignCellContainer>
      {value}
    </CampaignCellContainer>
  )
}

export default CampaignCell