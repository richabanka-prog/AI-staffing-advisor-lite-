import React, { useState, useRef, useEffect, useMemo } from 'react';
import DatePicker from 'react-datepicker';
import { isSameDay, format } from 'date-fns';
import { useShallow } from "zustand/react/shallow";
import 'react-datepicker/dist/react-datepicker.css';

import { DatepickerContainer, OptionsContainer, ButtonsContainer, CalendarButton, Option } from './styles';

import Icon from "../Icon"
import CustomInput from "./CustomInput"
import BottomModal from '../BottomModal';

import { DATE_OPTIONS, DEVICE_SIZES_PX, LOOKER_FILTER_KEYS } from '../../../constants/AppConstants'
import Mixpanel from '../../../services/MixPanel';
import { getScreenName } from '../../../utils/helpers';
import { useGlobalFiltersStore } from "../../../stores/global";

const getFormattedDate = (range) => {
  return `${!!range[0] ? format(range[0], "dd MMM yyyy") : ""} - ${!!range[1] ? format(range[1], "dd MMM yyyy") : ""}`
}

const AMAZON_DEMO_AGENCY_ID = "amazondemo"

const Datepicker = ({
  selected,
  disabled = false,
  className = "",
  onChange
}) => {
  const { globalFilters } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
  })))

  const [dateRange, setDateRange] = useState(null);
  const [dateOption, setDateOption] = useState(null);
  const [prevState, setPrevState] = useState({
    range: null,
    option: null
  });
  const [isMobileView, toggleMobileView] = useState(false)
  const [isOpen, togglePicker] = useState(false)
  const ref = useRef(null);

  const onOptionChange = (opt) => {
    setDateOption(opt);
    if (opt.key !== 'custom') {
      setDateRange(opt.getDateRange());
    }
  }

  const onSubmit = () => {
    if (!!dateOption && isValid) {
      onChange(dateOption.getDateFilterString(dateRange), dateOption);
      ref.current.setOpen(false);
      Mixpanel.trackEvent("Date Filter Applied", {
        'Screen name': getScreenName(),
        'Selected Time Frame': dateOption?.display
      })
      if (isOpen) {
        togglePicker(false)
      }
    }
  }

  const isValid = useMemo(() => {
    if (!!dateOption) {
      if (dateOption.key === 'custom') {
        return dateRange?.every(item => item != null)
      }
      return true;
    }
    return false
  }, [dateRange, dateOption]);

  useEffect(() => {
    const thisMonth = DATE_OPTIONS.find(item => item.key === 'this month');
    setDateRange(thisMonth.getDateRange());
    setDateOption(thisMonth);
    setPrevState({
      range: thisMonth.getDateRange(),
      option: thisMonth
    })
  }, []);

  useEffect(() => {
    const optionsContainer = document.querySelector(".Options")
    let opt = null
    if (selected?.length) {
      const prev = {
        range: selected,
        option: null
      }
      setDateRange(selected);
      const option = DATE_OPTIONS.find((item) => {
        const dr = item.getDateRange();
        const d1Match = dr?.[0] && isSameDay(dr[0], selected[0])
        const d2Match = dr?.[1] ? isSameDay(dr[1], selected[1]) : true;
        return d1Match && d2Match;
      })
      if (option) {
        setDateOption(option);
        prev.option = option;
        opt = option
      } else {
        const custom = DATE_OPTIONS.find(item => item.key === 'custom')
        setDateOption(custom)
        prev.option = custom;
        opt = custom
      }
      setPrevState(prev)
    } else {
      const thisMonth = DATE_OPTIONS.find(item => item.key === 'this month');
      setDateRange(thisMonth.getDateRange());
      setDateOption(thisMonth)
      setPrevState({
        range: thisMonth.getDateRange(),
        option: thisMonth
      })
      opt = thisMonth
    }
    if (isOpen) {
      const optionNode = [...optionsContainer.childNodes].find(item => item.innerText === opt.display)
      optionsContainer.scrollTo({ left: optionNode.offsetLeft - 50 })
    }
  }, [selected, isOpen]);

  useEffect(() => {
    if (window.innerWidth < DEVICE_SIZES_PX.MOBILE) {
      toggleMobileView(true)
    } else {
      toggleMobileView(false)
    }
  }, [window.innerWidth])

  const weekStartDay = (() => {
    if (globalFilters?.[LOOKER_FILTER_KEYS.AGENCY_ID] === AMAZON_DEMO_AGENCY_ID) return 0
    return 1;
  })()

  return (
    <DatepickerContainer className={className}>
      {
        isMobileView ? (
          <>
            <CustomInput
              value={getFormattedDate(dateRange)}
              label={dateOption?.display}
              disabled={disabled}
              onClick={() => {
                togglePicker(true)
                if (!isOpen) {
                  Mixpanel.trackEvent("Date Selector Clicked", {
                    "Screen name": getScreenName()
                  });
                }
              }}
            />
            <BottomModal isOpen={isOpen} onClose={() => togglePicker(false)}>
              {
                isOpen && (
                  <DatePicker
                    calendarClassName="Datepicker"
                    placeholderText='Please select a date'
                    ref={ref}
                    selected={dateRange?.[0]}
                    selectsRange={dateOption?.key !== 'today' && dateOption?.key !== 'yesterday'}
                    startDate={dateRange?.[0]}
                    endDate={dateRange?.[1]}
                    maxDate={new Date()}
                    calendarStartDay={weekStartDay}
                    onChange={(d) => {
                      const selectsRange = dateOption?.key !== 'today' && dateOption?.key !== 'yesterday';
                      if (!Array.isArray(d)) {
                        setDateOption(DATE_OPTIONS.find(item => item.key === 'custom'));
                        setDateRange([d])
                      } else {
                        setDateRange(d)
                        if (selectsRange) {
                          setDateOption(DATE_OPTIONS.find(item => item.key === 'custom'));
                        }
                      }
                    }}
                    monthsShown={1}
                    dateFormat="dd MMM yyyy"
                    formatWeekDay={nameOfDay => nameOfDay.substr(0, 1)}
                    customInput={<CustomInput label={dateOption?.display} disabled={disabled} />}
                    shouldCloseOnSelect={false}
                    openToDate={dateRange?.[0]}
                    disabled={disabled}
                    onCalendarOpen={() => {
                      Mixpanel.trackEvent("Date Selector Clicked", {
                        "Screen name": getScreenName(),
                      });
                    }}
                    inline
                  >
                    <>
                      <OptionsContainer className="Options">
                        {
                          DATE_OPTIONS.map((opt) => (
                            <Option
                              key={opt.key}
                              active={dateOption?.key === opt.key}
                              onClick={() => onOptionChange(opt)}
                            >
                              {opt.display}
                              {dateOption?.key === opt.key && <Icon name="tick" />}
                            </Option>
                          ))
                        }
                      </OptionsContainer>
                      <ButtonsContainer>
                        <CalendarButton
                          onClick={() => {
                            ref.current.setOpen(false);
                            setDateOption(prevState.option)
                            setDateRange(prevState.range)
                            if (isOpen) {
                              togglePicker(false)
                            }
                          }}
                        >
                          Cancel
                        </CalendarButton>
                        <CalendarButton
                          submit
                          disabled={!isValid}
                          onClick={onSubmit}
                        >
                          Apply
                        </CalendarButton>
                      </ButtonsContainer>
                    </>
                  </DatePicker>
                )
              }
            </BottomModal>
          </>
        )
          : (
            <DatePicker
              calendarClassName="Datepicker"
              placeholderText='Please select a date'
              ref={ref}
              selected={dateRange?.[0]}
              selectsRange={dateOption?.key !== 'today' && dateOption?.key !== 'yesterday'}
              startDate={dateRange?.[0]}
              endDate={dateRange?.[1]}
              maxDate={new Date()}
              calendarStartDay={weekStartDay}
              onChange={(d) => {
                const selectsRange = dateOption?.key !== 'today' && dateOption?.key !== 'yesterday';
                if (!Array.isArray(d)) {
                  setDateOption(DATE_OPTIONS.find(item => item.key === 'custom'));
                  setDateRange([d])
                } else {
                  setDateRange(d)
                  if (selectsRange) {
                    setDateOption(DATE_OPTIONS.find(item => item.key === 'custom'));
                  }
                }
              }}
              monthsShown={2}
              dateFormat="dd MMM yyyy"
              formatWeekDay={nameOfDay => nameOfDay.substr(0, 1)}
              customInput={<CustomInput label={dateOption?.display} disabled={disabled} />}
              shouldCloseOnSelect={false}
              openToDate={dateRange?.[0]}
              disabled={disabled}
            >
              <>
                <OptionsContainer>
                  {
                    DATE_OPTIONS.map((opt) => (
                      <Option
                        key={opt.key}
                        active={dateOption?.key === opt.key}
                        onClick={() => onOptionChange(opt)}
                      >
                        {opt.display}
                        {dateOption?.key === opt.key && <Icon name="tick" />}
                      </Option>
                    ))
                  }
                </OptionsContainer>
                <ButtonsContainer>
                  <CalendarButton
                    onClick={() => {
                      ref.current.setOpen(false);
                      setDateOption(prevState.option)
                      setDateRange(prevState.range)
                    }}
                  >
                    Cancel
                  </CalendarButton>
                  <CalendarButton
                    submit
                    disabled={!isValid}
                    onClick={onSubmit}
                  >
                    Apply
                  </CalendarButton>
                </ButtonsContainer>
              </>
            </DatePicker>
          )
      }
    </DatepickerContainer>
  );
}

export default Datepicker;