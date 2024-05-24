import React from "react";
import { useShallow } from "zustand/react/shallow";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
  OptionsContainer,
  Buttons,
  DownloadReport,
} from "./styles";

import Datepicker from "../common/Datepicker";
import Icon from "../common/Icon";
import ScheduleReport from "../ScheduleReport";
import SaveFilters from "../SaveFilter";

import Mixpanel from "../../services/MixPanel";
import { getScreenName } from "../../utils/helpers";
import { useGlobalDataStore } from "../../stores/global";

const SUBTITLE = "Track, manage and forecast your campaign performance";

const Subheader = ({
  selectedDate,
  viewMode,
  datePickerDisabled = false,
  onDateChange,
  advancedFilters,
  advancedFilterOptions,
  showSaveFilters = true,
  showScheduleReport = true,
}) => {
  const { username } = useGlobalDataStore(useShallow((state) => ({
    username: state.username,
  })))

  if (!username) {
    return null;
  }

  return (
    <SubheaderContainer>
      <TextContainer>
        <span>
          <strong>Welcome,</strong>&nbsp;{username}&nbsp;
          <Icon name="wave" height="24" width="24" />
        </span>
        <p>{SUBTITLE}</p>
      </TextContainer>
      <OptionsContainer>
        <Buttons>
          <SaveFilters
            type="dashboard"
            viewMode={viewMode}
            advancedFilters={advancedFilters}
            advancedFilterOptions={advancedFilterOptions}
          />
          <ScheduleReport
            type="dashboard"
            advancedFilters={advancedFilters}
            advancedFilterOptions={advancedFilterOptions}
          />
        </Buttons>
        <DatepickerContainer
          onClick={() => {
            Mixpanel.trackEvent("Date Selector Clicked", {
              "Screen name": getScreenName(),
            });
          }}
        >
          <Datepicker
            selected={selectedDate}
            disabled={datePickerDisabled}
            className="MainPage__Datepicker"
            onChange={onDateChange}
          />
        </DatepickerContainer>
      </OptionsContainer>
    </SubheaderContainer>
  );
};

export default Subheader;
