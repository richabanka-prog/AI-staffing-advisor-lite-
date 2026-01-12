import React, { useState, useEffect } from 'react';
import { useShallow } from "zustand/react/shallow";
import { useSearchParams } from 'react-router-dom';
import {
  endOfMonth,
  endOfWeek,
  parse,
  startOfMonth,
  startOfWeek
} from 'date-fns';

import {
  SubheaderContainer,
  TitleContainer,
  Title,
  Text,
  SaveScheduleContainer,
  WelcomeTextContainer
} from './styles';

import Icon from '../Icon';
import Datepicker from '../Datepicker';
import SaveOrSchedule from '../SaveSchedule';

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import { DATE_OPTIONS, GLOBAL_FILTER_KEYS, MIXPANEL_ATTRIBUTES_KEY } from '../../../constants/AppConstants';
import { formatDate } from '../../../utils/dateHelpers';
import Mixpanel from '../../../services/MixPanel';

const Subheader = ({
  title,
  entity,
  entityType,
  advancedFilters,
  filters,
  advancedFilterOptions,
  showAdvancedFiltersInForm = false,
  showWelcomeText = false,
  filtersDisabled = false,
  showSaveSchedule = true,
  showDatepicker = true,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { userDetails, weekStart } = useGlobalDataStore(useShallow((state) => ({
    userDetails: state.userDetails,
    weekStart: state.weekStart
  })))

  const { currentProduct, globalFilters } = useGlobalFiltersStore(useShallow((state) => ({
    currentProduct: state.currentProduct,
    globalFilters: state.globalFilters,
  })))

  const [selectedDate, setSelectedDate] = useState(null);

  const onDateChange = (date, option) => {
    let toEndDate = date;
    if (option.key === "this month") {
      const start = startOfMonth(new Date());
      const end = endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "week") {
      const THIS_WEEK = `${formatDate(
        startOfWeek(new Date(), { weekStartsOn: weekStart }),
        "start"
      )} to ${formatDate(new Date(), "end")}`

      if (date === THIS_WEEK) {
        toEndDate = `${formatDate(
          startOfWeek(new Date(), { weekStartsOn: weekStart }),
          "start"
        )} to ${formatDate(endOfWeek(new Date(), { weekStartsOn: weekStart }), "end")}`
      }
    }
    if (option.key === "custom") {
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date === dateOption.getDateFilterString()) {
        // toEndDate = dateOption.getDateFilterStringTillEnd();
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [GLOBAL_FILTER_KEYS.DATE]: date,
      [GLOBAL_FILTER_KEYS.DATE_PROJECTED_SPEND]: toEndDate,
    });
    Mixpanel.trackEvent("Date filter selected", {
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: currentProduct?.title,
      [MIXPANEL_ATTRIBUTES_KEY.DATE_SELECTED]: date,
    });
  };

  useEffect(() => {
    if (!!globalFilters) {
      const { [GLOBAL_FILTER_KEYS.DATE]: date } = globalFilters;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
    }
  }, [globalFilters]);

  return (
    <SubheaderContainer>
      <TitleContainer isTitlePresent={!!title || !!showWelcomeText}>
        {!!showWelcomeText && (
          <>
            <WelcomeTextContainer>
              <strong>Welcome,</strong>&nbsp;{userDetails?.name}&nbsp;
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
                  Showing analytics for {entityType?.toLowerCase()} <strong>{entity}</strong>
                </Text>
              )
            }
          </>
        )}
      </TitleContainer>
      <SaveScheduleContainer>
        {
          showSaveSchedule && (
            <SaveOrSchedule
              filters={filters}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              showAdvancedFiltersInForm={showAdvancedFiltersInForm}
            />
          )
        }
        {
          showDatepicker && (
            <Datepicker
              selected={selectedDate}
              className="Datepicker__mobile"
              onChange={onDateChange}
              disabled={filtersDisabled}
            />
          )
        }
      </SaveScheduleContainer>
    </SubheaderContainer>
  );
}

export default Subheader;
