import React from 'react';
import { useShallow } from "zustand/react/shallow";

import {
  SubheaderContainer,
  TitleContainer,
  Title,
  Text,
  SaveScheduleContainer,
  WelcomeTextContainer
} from './styles';

import SaveFilters from '../../SaveFilter';
import ScheduleReport from '../../ScheduleReport';
import Icon from '../Icon';

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";

const Subheader = ({
  title,
  entity,
  entityType,
  showWelcomeText = false,
  saveViewEnabled = true,
  scheduleEnabled = true,
  viewMode,
  advancedFilters,
  advancedFilterOptions
}) => {
  const { username } = useGlobalDataStore(useShallow((state) => ({
    username: state.username,
  })))

  const { currentProduct } = useGlobalFiltersStore(useShallow((state) => ({
    currentProduct: state.currentProduct,
  })))

  return (
    <SubheaderContainer>
      <TitleContainer>
        {
          showWelcomeText && (
            <>
              <WelcomeTextContainer>
                <strong>Welcome,</strong>&nbsp;{username}&nbsp;
                <Icon name="wave" height="24" width="24" />
              </WelcomeTextContainer>
              <Text>{currentProduct?.subtitle || ""}</Text>
            </>
          )
        }
        {
          !showWelcomeText && (
            <>
              <Title>{title}</Title>
              <Text>Showing analytics for {entityType} <strong>{entity}</strong></Text>
            </>
          )
        }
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
