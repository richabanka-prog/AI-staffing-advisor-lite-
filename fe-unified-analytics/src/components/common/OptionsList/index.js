import React, { forwardRef } from 'react';

import { Option, OptionsListContainer } from './styles'

import Icon from '../Icon';

const OptionsList = forwardRef(({
  options,
  className,
  onSelect,
}, ref) => {
  return (
    <OptionsListContainer className={className} ref={ref}>
      {
        !!options.length && options.map(option => (
          <Option key={option.id} onClick={() => onSelect(option)} icon={!!option.icon}>
            {
              option.icon && (
                <Icon name={option.icon} height="14" width="14" />
              )
            }
            {option.title}
          </Option>
        ))
      }
    </OptionsListContainer >
  );
})

export default OptionsList;