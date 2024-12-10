import React, { useState } from 'react';
import { useShallow } from "zustand/react/shallow";

import {
  SubheaderContainer,
  TitleContainer,
  Title,
  Text,
  SaveScheduleContainer,
  WelcomeTextContainer
} from './styles';

import ScheduleReport from '../../ScheduleReport';
import Icon from '../Icon';
import Datepicker from '../Datepicker';

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";

const Subheader = ({
  title,
  entity,
  entityType,
  showWelcomeText = false,
  scheduleEnabled = true,
  advancedFilters,
  advancedFilterOptions,
  onDateChange
}) => {
  const { username } = useGlobalDataStore(useShallow((state) => ({
    username: state.username,
  })))

  const { currentProduct } = useGlobalFiltersStore(useShallow((state) => ({
    currentProduct: state.currentProduct,
  })))

  const [selectedDate, setSelectedDate] = useState(null);

  return (
    <SubheaderContainer>
      <TitleContainer isTitlePresent={!!title || !!showWelcomeText}>
        {!!showWelcomeText && (
          <>
            <WelcomeTextContainer>
              <strong>Welcome,</strong>&nbsp;{username}&nbsp;
              <Icon name="wave" height="24" width="24" />
            </WelcomeTextContainer>
            <Text>{currentProduct?.subtitle || ""}</Text>
          </>
        )}
        {!showWelcomeText && (
          <>
            {!!title && <Title>{title}</Title>}
            {
              !!entity && (
                <Text>
                  Showing analytics for {entityType} <strong>{entity}</strong>
                </Text>
              )
            }
          </>
        )}
      </TitleContainer>
      <SaveScheduleContainer>
        <Datepicker
          selected={selectedDate}
          className="Datepicker__mobile"
          onChange={onDateChange}
        // disabled={isDbLoading}
        />
        {scheduleEnabled && (
          <ScheduleReport
            type="dashboard"
            advancedFilters={advancedFilters}
            advancedFilterOptions={advancedFilterOptions}
          />
        )}
      </SaveScheduleContainer>
    </SubheaderContainer>
  );
}

export default Subheader;
