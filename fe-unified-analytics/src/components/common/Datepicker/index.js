import React, { useState, forwardRef, useRef, useEffect, useMemo } from 'react';
import DatePicker from 'react-datepicker';
import { isSameDay } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';

import { DatepickerContainer, Button, Label, OptionsContainer, ButtonsContainer, CalendarButton, Option } from './styles';

// import { calendar, tick } from '../../../assets/icons';
import Icon from "../Icon"

import { DATE_OPTIONS } from '../../../constants/AppConstants'

const CustomInput = forwardRef(({ value, label, disabled, onClick }, ref) => (
    <Button onClick={onClick} ref={ref} disabled={disabled}>
        {/* <img src={calendar} alt="calendar" /> */}
        <Icon name="calendar" />
        {label && <Label>{label}</Label>}
        {value || 'Please select a date'}
    </Button>
));

const Datepicker = ({ selected, disabled = false, onChange }) => {
    const [dateRange, setDateRange] = useState(null);
    const [dateOption, setDateOption] = useState(null);
    const [prevState, setPrevState] = useState({
        range: null,
        option: null
    });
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
            } else {
                const custom = DATE_OPTIONS.find(item => item.key === 'custom')
                setDateOption(custom)
                prev.option = custom;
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
        }
    }, [selected]);

    return (
        <DatepickerContainer>
            <DatePicker
                calendarClassName="Datepicker"
                placeholderText='Please select a date'
                ref={ref}
                selected={dateRange?.[0]}
                selectsRange={dateOption?.key !== 'today' && dateOption?.key !== 'yesterday'}
                startDate={dateRange?.[0]}
                endDate={dateRange?.[1]}
                maxDate={new Date()}
                calendarStartDay={1}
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
                                    {/* {dateOption?.key === opt.key && <img src={tick} alt="tick" />} */}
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
        </DatepickerContainer>
    );
}

export default Datepicker;