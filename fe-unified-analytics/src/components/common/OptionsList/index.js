import React, { forwardRef } from 'react';

import { Option, OptionsListContainer } from './styles'

const OptionsList = forwardRef(({
  options,
  className,
  onSelect,
}, ref) => {
  return (
    <OptionsListContainer className={className} ref={ref}>
      {
        !!options.length && options.map(option => (
          <Option key={option.id} onClick={() => onSelect(option)}>
            {option.title}
          </Option>
        ))
      }
    </OptionsListContainer >
  );
})

export default OptionsList;