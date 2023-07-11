import React from 'react';

import { Option, OptionsListContainer } from './styles'

const OptionsList = ({
  options,
  className,
  onSelect
}) => {
  return (
    <OptionsListContainer className={className}>
      {
        !!options.length && options.map(option => (
          <Option key={option.id} onClick={() => onSelect(option)}>
            {option.title}
          </Option>
        ))
      }
    </OptionsListContainer>
  );
}

export default OptionsList;