import React, { useEffect, useState } from 'react';

import { TabContainer, Option } from './styles'

const Tab = ({
  options,
  idKey = "id",
  displayKey = "title",
  selected,
  onTabChange
}) => {
  const [active, setActive] = useState('')

  const onTabClick = (option) => {
    setActive(option)
    if (onTabChange) {
      onTabChange(option[displayKey])
    }
  }

  useEffect(() => {
    setActive(selected)
  }, [selected])

  return (
    <TabContainer>
      {
        !!options.length && (
          options.map(item => (
            <Option key={item[idKey]} onClick={() => onTabClick(item)} active={active === item[displayKey]}>
              {item[displayKey]}
            </Option>
          ))
        )
      }
    </TabContainer>
  );
}

export default Tab;