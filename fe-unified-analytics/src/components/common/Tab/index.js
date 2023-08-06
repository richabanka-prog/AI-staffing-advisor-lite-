import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { TabContainer, Option } from './styles'

const Tab = ({
  options,
  idKey = "id",
  displayKey = "title",
  linkKey = "redirect",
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
            <Link to={item[linkKey]} key={item[idKey]}>
              <Option key={item[idKey]} onClick={() => onTabClick(item)} active={active === item[displayKey]}>
                {item[displayKey]}
              </Option>
            </Link>
          ))
        )
      }
    </TabContainer>
  );
}

export default Tab;