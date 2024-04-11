import React from 'react';

import {
  UnifiedViewContainer,
} from "./styles"

import Subheader from '../../components/Subheader';

const UnifiedView = ({
  username,
  hierarchyData,
  viewMode,
  views,
  dashboards,
  isDbLoading = false
}) => {
  return (
    <UnifiedViewContainer>
      <Subheader
        name={username}
        selectedDate={null}
        hierarchyData={hierarchyData}
        dashboards={dashboards}
        viewMode={viewMode}
        views={views}
        onDateChange={() => { }}
        datePickerDisabled={isDbLoading}
      />
    </UnifiedViewContainer>
  );
}

export default UnifiedView;
