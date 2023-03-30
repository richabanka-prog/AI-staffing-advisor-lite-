import React, { useState, forwardRef, useRef } from 'react';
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

const Datepicker = () => {
    const [dateRange, setDateRange] = useState([new Date('03-01-2023'), new Date('03-31-2023')]);
    const [dateOption, setDateOption] = useState('Custom range');
    const ref = useRef(null);
    const [startDate, endDate] = dateRange;
    return (
        <DatepickerContainer>
            <DatePicker
                calendarClassName="Datepicker"
                ref={ref}
                selected={startDate}
                selectsRange
                startDate={startDate}
                endDate={endDate}
                onChange={(date) => setDateRange(date)}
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
