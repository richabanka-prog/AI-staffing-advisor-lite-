import React, { useState, forwardRef, useRef, useEffect } from 'react';
import DatePicker from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';
import { DatepickerContainer, Button, Label, OptionsContainer, ButtonsContainer, CalendarButton, Option } from './styles';

import { calendar, tick } from '../../../assets/icons';

import { DATE_OPTIONS } from '../../../constants/AppConstants'

const CUSTOM_DATE_RANGE = { key: 'custom', display: 'Custom Range' };

const formatDate = (date) => {
    const month = (date.getMonth() + 1) <= 9 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
    const day = (date.getDate()) <= 9 ? `0${date.getDate()}` : date.getDate();
    return `${date.getFullYear()}-${month}-${day} 00:00:00`
}

const CustomInput = forwardRef(({ value, label, onClick }, ref) => (
    <Button onClick={onClick} ref={ref}>
        <img src={calendar} alt="calendar" />
        {label && <Label>{label}</Label>}
        {value || 'Please select a date'}
    </Button>
));

const Datepicker = ({ selected, onChange }) => {
    const [dateRange, setDateRange] = useState(null);
    const [dateOption, setDateOption] = useState(null);
    const ref = useRef(null);

    const onOptionChange = (opt) => {
        setDateOption(opt);
        if (opt.key !== 'custom') {
            setDateRange(opt.getDateRange());
        }
    }

    useEffect(() => {
        if (selected?.length) {
            setDateRange(selected);
        }
    }, [selected]);

    useEffect(() => {
        const thisMonth = DATE_OPTIONS.find(item => item.key === 'this month');
        setDateRange(thisMonth.getDateRange());
        setDateOption(thisMonth)
    }, []);

    const onSubmit = () => {
        if (!!dateOption) {
            if (dateOption.key !== 'custom') {
                onChange(dateOption.key);
            } else if (dateRange?.every(item => item != null)) {
                onChange(`${formatDate(dateRange[0])} to ${formatDate(dateRange[1])}`);
            }
            ref.current.setOpen(false);
        }
    }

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
                onChange={(d) => {
                    if (d[1] === null) {
                        setDateOption(CUSTOM_DATE_RANGE);
                    }
                    setDateRange(d)
                }}
                monthsShown={2}
                dateFormat="dd MMM yyyy"
                formatWeekDay={nameOfDay => nameOfDay.substr(0, 1)}
                customInput={<CustomInput label={dateOption?.display} />}
                shouldCloseOnSelect={false}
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
                                    {dateOption?.key === opt.key && <img src={tick} alt="tick" />}
                                </Option>
                            ))
                        }
                    </OptionsContainer>
                    <ButtonsContainer>
                        <CalendarButton
                            onClick={() => {
                                ref.current.setOpen(false);
                                setDateRange([null, null]);
                                setDateOption(null)
                            }}
                        >
                            Cancel
                        </CalendarButton>
                        <CalendarButton submit onClick={onSubmit}>Apply</CalendarButton>
                    </ButtonsContainer>
                </>
            </DatePicker>
        </DatepickerContainer>
    );
}

export default Datepicker;
