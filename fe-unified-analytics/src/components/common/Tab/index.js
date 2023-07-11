import React, { useState } from 'react';

import { TabContainer, Option } from './styles'

const Tab = ({
  options,
  onTabChange
}) => {
  const [active, setActive] = useState('')

  const onTabClick = (option) => {
    setActive(option)
    if (onTabChange) {
      onTabChange(option)
    }
  }

  return (
    <TabContainer>
      {
        !!options.length && (
          options.map(item => (
            <Option key={item} onClick={() => onTabClick(item)} active={active === item}>
              {item}
            </Option>
          ))
        )
      }
    </TabContainer>
  );
}

export default Tab;