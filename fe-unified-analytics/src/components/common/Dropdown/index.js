import React, { useMemo, useState } from 'react';

import { arrowDownSolid } from '../../../assets/icons';

import { DropdownContainer, Button, OptionsContainer, Option } from './styles';

const Dropdown = ({
    options,
    selected,
    idKey = 'id',
    valueKey = 'value',
    placeholder = 'Please select an option',
    onChange,
    displayFormatter = (value) => value,
}) => {
    const [isDropdownActive, toggleDropdown] = useState(false);

    const displayValue = useMemo(() => {
        if (!!selected) {
            return options.find((option) => option[valueKey] === selected[valueKey])[valueKey];
        }
        return placeholder;
    }, [selected, options, placeholder, valueKey])

    return (
        <DropdownContainer>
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
                                    {option.value}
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
