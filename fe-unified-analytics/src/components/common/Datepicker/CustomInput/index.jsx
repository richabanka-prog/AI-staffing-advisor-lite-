import React, { forwardRef } from 'react';

import { Button, Label, IconContainer } from '../styles';

import Icon from "../../Icon"

const CustomInput = forwardRef(({ value, label, disabled, onClick }, ref) => (
  <Button onClick={onClick} ref={ref} disabled={disabled}>
    <IconContainer>
      <Icon name="calendar" height={16} width={16} />
    </IconContainer>
    {label && <Label>{label}</Label>}
    <span>

      {value || 'Please select a date'}
    </span>
  </Button>
));

export default CustomInput
