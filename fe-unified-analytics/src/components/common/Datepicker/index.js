import React, { useState, forwardRef, useRef, useEffect } from 'react';
import DatePicker from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';
import { DatepickerContainer, Button, Label, OptionsContainer, ButtonsContainer, CalendarButton, Option } from './styles';

import { calendar, tick } from '../../../assets/icons';

import { DATE_OPTIONS } from '../../../constants/AppConstants'

const formatDate = (date) => {
    const month = (date.getMonth() + 1) <= 9 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
    const day = (date.getDate()) <= 9 ? `0${date.getDate()}` : date.getDate();
    return `${date.getFullYear()}/${month}/${day}`
}

const CustomInput = forwardRef(({ value, onClick }, ref) => (
    <Button onClick={onClick} ref={ref}>
        <img src={calendar} alt="calendar" />
        <Label>This Month</Label>
        {value}
    </Button>
));

const Datepicker = ({ selected, onChange }) => {
    const [dateRange, setDateRange] = useState(null);
    const [dateOption, setDateOption] = useState(DATE_OPTIONS[DATE_OPTIONS.length - 1]);
    const ref = useRef(null);

    const onDateChange = (date, opt) => {
        const option = opt || dateOption;
        if (!!option) {
            if (option.key !== 'custom') {
                onChange(option.key);
            } else {
                // const d = date || dateRange
                // if (d.every(item => item != null)) {
                //     const uriEncodedString = `${encodeURIComponent(formatDate(date[0]))}+to+${encodeURIComponent(formatDate(date[1]))}`;
                //     onChange(uriEncodedString);
                // }
            }
            setDateOption(opt)
        }
        setDateRange(date);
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
                onChange={(d) => onDateChange(d, null)}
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
                                    key={opt.key}
                                    active={dateOption.key === opt.key}
                                    onClick={() => onDateChange(null, opt)}
                                >
                                    {opt.display}
                                    {dateOption.key === opt.key && <img src={tick} alt="tick" />}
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
                        >
                            Cancel
                        </CalendarButton>
                        <CalendarButton submit onClick={() => ref.current.setOpen(false)}>Apply</CalendarButton>
                    </ButtonsContainer>
                </>
            </DatePicker>
        </DatepickerContainer>
    );
}

export default Datepicker;
