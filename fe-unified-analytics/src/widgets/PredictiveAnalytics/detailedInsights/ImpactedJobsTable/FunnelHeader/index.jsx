import React, { useState } from 'react';
import { HeaderContainer, HeaderTitle, SwitchContainer, SwitchLabel } from './styles';
import Switch from '../../../../../components/common/Switch';

const FunnelHeader = ({ onToggleBackfill, showBackfill, header }) => {
  const handleToggleBackfill = () => {
    onToggleBackfill(!showBackfill)
  }

  return (
    <HeaderContainer>
      <HeaderTitle>{header}</HeaderTitle>
      <SwitchContainer>
        <SwitchLabel htmlFor="backfill-toggle">
          Original
        </SwitchLabel>
        <Switch value={showBackfill} onChange={handleToggleBackfill} />
        <SwitchLabel htmlFor="backfill-toggle">
          Missed events
        </SwitchLabel>
      </SwitchContainer>
    </HeaderContainer>
  );
};

export default FunnelHeader;