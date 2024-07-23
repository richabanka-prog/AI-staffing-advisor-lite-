import React from 'react';

import {
  SubheaderContainer,
  TitleContainer,
  Title,
  Text,
  SaveScheduleContainer
} from './styles';

import SaveFilters from '../../SaveFilter';
import ScheduleReport from '../../ScheduleReport';

const Subheader = ({
  title,
  entity,
  saveViewEnabled = true,
  scheduleEnabled = true,
  viewMode,
  advancedFilters,
  advancedFilterOptions
}) => {
  return (
    <SubheaderContainer>
      <TitleContainer>
        <Title>{title}</Title>
        <Text>Showing {title?.toLocaleLowerCase()} analytics for <strong>{entity}</strong></Text>
      </TitleContainer>
      <SaveScheduleContainer>
        {
          saveViewEnabled && (
            <SaveFilters
              type="dashboard"
              viewMode={viewMode}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
            />
          )
        }
        {
          scheduleEnabled && (
            <ScheduleReport
              type="dashboard"
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
            />
          )
        }
      </SaveScheduleContainer>
    </SubheaderContainer>
  );
}

export default Subheader;
