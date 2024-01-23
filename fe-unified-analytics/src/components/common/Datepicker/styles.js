import styled from 'styled-components';
import { devices } from '../../../constants/AppConstants';

export const DatepickerContainer = styled.div`

    .react-datepicker-popper {
        z-index: 2;
    }

    .Datepicker {
        font-family: 'San Francisco';
        background: #FFFFFF;
        border: 1px solid #CBD5E0;
        box-shadow: 0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05);
        border-radius: 0.25rem;
        padding: 1rem;
        padding-bottom: 4rem;
        display: flex;
        justify-content: flex-end;

        @media only screen and (max-width: 720px) {
            min-width: 94vw;
        }
        @media only screen and (min-width: 720px) and (max-width: 800px) {
            min-width: 89vw;
        }
        @media only screen and (min-width: 800px) and (max-width: 900px) {
            min-width: 82vw;
        }
        @media only screen and (min-width: 900px) and (max-width: 1000px) {
            min-width: 75vw;
        }
        @media only screen and (min-width: 1000px) and (max-width: 1150px) {
            min-width: 65vw;
        }
        @media only screen and (min-width: 1150px) and (max-width: 1300px) {
            min-width: 57vw;
        }
        @media only screen and (min-width: 1300px) and (max-width: 1450px) {
            min-width: 50vw;
        }
        @media only screen and (min-width: 1450px) and (max-width: 1600px) {
            min-width: 44vw;
        }
        @media only screen and (min-width: 1600px) {
            min-width: 40vw;
        }

        .react-datepicker__children-container {
            width: initial;
        }

        .react-datepicker__month-container {

            .react-datepicker__week {
                display: flex;
            }

            .react-datepicker__header {
                background: #FFFFFF;
                border: none;

                .react-datepicker__current-month {
                    color: #374151;
                    font-weight: 500;
                    font-size: 0.9rem;
                    opacity: 0.7;
                    padding-bottom: 0.8rem;
                }

                .react-datepicker__day-name {
                    font-weight: 600;
                    font-size: 0.8rem;
                    color: #6B7280;
                    margin: 0;
                    padding: 0.1rem;
                    width: 2rem;
                    height: 2rem;
                }
            }
            .react-datepicker__day {
                color: #374151;
                font-weight: 400;
                font-size: 0.8rem;
                margin: 0;
                padding: 0.1rem 0.3rem;
                border-radius: 0;
                width: 2rem;
                height: 2rem;

                &:not(.react-datepicker__day--in-range):hover {
                    background-color: #ECEFFF;
                    border-radius: 4px;
                }
            }

            .react-datepicker__day--selected {
                background-color: #303F9F !important;
                color: #FFFFFF !important;
            }

            .react-datepicker__day--in-selecting-range {
                background-color: #ECEFFF;
                color: #374151;
            }

            .react-datepicker__day--keyboard-selected {
                background-color: #FFFFFF;
                border: none;
            }
            .react-datepicker__day--outside-month {
                color: #ffffff !important;
                background-color: transparent !important;
            }

            .react-datepicker__day--today:not(.react-datepicker__day--outside-month, .react-datepicker__day--in-range) {
                border: 1px solid #374151;
                border-radius: 4px;
                background-color: #FFFFFF;
                /* opacity: 0.5; */
            }

            .react-datepicker__day--in-range:not(.react-datepicker__day--outside-month) {
                background: #ECEFFF;
            }

            .react-datepicker__day--in-range, .react-datepicker__day--outside-month {
                background: #FFFFFF;
            }

            .react-datepicker__day--range-start:not(.react-datepicker__day--outside-month), .react-datepicker__day--range-end:not(.react-datepicker__day--outside-month) {
                background-color: #303F9F;
                color: #FFFFFF;
                
                &:hover {
                    color: #FFFFFF;
                }
            }
            .react-datepicker__day--range-start {
                border-radius: 0;
                border-top-left-radius: 4px;
                border-bottom-left-radius: 4px;
            }
            .react-datepicker__day--range-end {
                border-top-right-radius: 4px;
                border-bottom-right-radius: 4px;
            }

            .react-datepicker__day--disabled {
                cursor: not-allowed;
            }
        }
        .react-datepicker__navigation {
            top: 20px;
        }
        .react-datepicker__navigation--previous {
            left: 25.5%;
        }
        .react-datepicker__navigation--next {
            right: 6%;
        }
    }
`;

export const Button = styled.button`
    background-color: #FFFFFF;
    border: 1px solid #E5E7EB;
    border-radius: 0.3rem;
    padding: 0.6rem 0.7rem;
    color: #374151;
    font-weight: 500;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.9rem;
    cursor: ${props => props.disabled ? "not-allowed" : "pointer"};

    @media screen and ${devices.mobile} {
        width: 100%
    }
`;

export const Label = styled.div`
    background: rgba(83, 71, 71, 0.1);
    border-radius: 0.4rem;
    padding: 0.3rem 0.5rem;
    color: #344054;
    font-weight: 500;
    font-size: 0.8rem;
`;

export const OptionsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
    padding: 1rem;
    position: absolute;
    top: 0.6rem;
    left: 1rem;

    span {
        cursor: pointer;
    }
`;

export const Option = styled.span`
    cursor: pointer;
    color: ${props => props.active ? '#303F9F' : '#374151'};
    font-weight: 500;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.2rem;

    &:hover {
        color: #303F9F;
    }
`;

export const ButtonsContainer = styled.div`
    display: flex;
    gap: 1rem;
    position: absolute;
    bottom: 1rem;
    right: 3rem;
`;

export const CalendarButton = styled.button`
    background-color: ${props => props.submit ? '#303F9F' : '#FFFFFF'};
    color: ${props => props.submit ? '#FFFFFF' : '#374151'};
    border: ${props => props.submit ? 'none' : '1px solid #CBD5E0'};
    font-weight: 500;
    font-size: 0.9rem;
    padding: 0.5rem 1rem;
    border-radius: 0.3rem;
    cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
`;
