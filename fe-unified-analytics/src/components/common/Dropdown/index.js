import React, { useMemo, useState, useRef } from 'react';

import { arrowDownSolid } from '../../../assets/icons';

import { DropdownContainer, Button, OptionsContainer, Option } from './styles';

import useOnClickOutside from '../../../utils/useOnClickOutside'

const Dropdown = ({
    options,
    selected,
    idKey = 'id',
    valueKey = 'value',
    placeholder = 'Please select an option',
    className = '',
    onChange,
    displayFormatter = (value) => value,
}) => {
    const [isDropdownActive, toggleDropdown] = useState(false);
    const wrapperRef = useRef(null);

    const displayValue = useMemo(() => {
        if (!!selected) {
            return options.find((option) => option[valueKey] === selected[valueKey])[valueKey];
        }
        return placeholder;
    }, [selected, options, placeholder, valueKey]);

    useOnClickOutside(wrapperRef, () => {
        if (isDropdownActive) {
            toggleDropdown(false);
        }
    });

    return (
        <DropdownContainer className={className ? className : ''} ref={wrapperRef}>
            <Button
                active={isDropdownActive}
                onClick={() => toggleDropdown(!isDropdownActive)}
            >
                {displayFormatter(displayValue)}
                <img src={arrowDownSolid} alt="down arrow" />
            </Button>
            {
                isDropdownActive && (
                    <OptionsContainer>
                        {
                            options.map((option) => (
                                <Option
                                    key={option[idKey]}
                                    onClick={() => {
                                        onChange(option);
                                        toggleDropdown(false);
                                    }}
                                >
                                    {option[valueKey]}
                                </Option>
                            ))
                        }
                    </OptionsContainer>
                )
            }
        </DropdownContainer>
    );
}

export default Dropdown;
