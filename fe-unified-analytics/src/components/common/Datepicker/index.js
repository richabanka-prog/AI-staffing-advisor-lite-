import React, { useState, forwardRef, useRef, useEffect } from 'react';
import DatePicker from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';
import { DatepickerContainer, Button, Label, OptionsContainer, ButtonsContainer, CalendarButton, Option } from './styles';

import { calendar, tick } from '../../../assets/icons';

const DATE_OPTIONS = ['Today', 'Yesterday', 'This week', 'Last week', 'This month', 'Last month', 'Last 30 days', 'Custom range'];

const CustomInput = forwardRef(({ value, onClick }, ref) => (
    <Button onClick={onClick} ref={ref}>
        <img src={calendar} alt="calendar" />
        <Label>This Month</Label>
        {value}
    </Button>
));

const Datepicker = ({ selected, onChange }) => {
    const [dateRange, setDateRange] = useState(null);
    const [dateOption, setDateOption] = useState('Custom range');
    const ref = useRef(null);

    const onDateChange = (date) => {
        setDateRange(date);
        if (onChange && date.every(item => item != null)) {
            onChange(date);
        }
    }

    useEffect(() => {
        if (selected?.length) {
            setDateRange(selected);
        }
    }, [selected]);

    return (
        <DatepickerContainer>
            <DatePicker
                calendarClassName="Datepicker"
                ref={ref}
                selected={dateRange?.[0]}
                selectsRange
                startDate={dateRange?.[0]}
                endDate={dateRange?.[1]}
                onChange={onDateChange}
                monthsShown={2}
                dateFormat="dd MMM yyyy"
                formatWeekDay={nameOfDay => nameOfDay.substr(0, 1)}
                customInput={<CustomInput />}
                shouldCloseOnSelect={false}
            >
                <>
                    <OptionsContainer>
                        {
                            DATE_OPTIONS.map((opt) => (
                                <Option
                                    active={dateOption === opt}
                                    onClick={() => setDateOption(opt)}
                                >
                                    {opt}
                                    {dateOption === opt && <img src={tick} alt="tick" />}
                                </Option>
                            ))
                        }
                    </OptionsContainer>
                    <ButtonsContainer>
                        <CalendarButton
                            onClick={() => {
                                ref.current.setOpen(false);
                                setDateRange([null, null])
                            }}
                        >Cancel</CalendarButton>
                        <CalendarButton submit onClick={() => ref.current.setOpen(false)}>Apply</CalendarButton>
                    </ButtonsContainer>
                </>
            </DatePicker>
        </DatepickerContainer>
    );
}

export default Datepicker;
