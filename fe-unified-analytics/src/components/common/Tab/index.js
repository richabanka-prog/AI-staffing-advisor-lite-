import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import { TabContainer, Option } from './styles'

const Tab = ({
  options,
  idKey = "id",
  displayKey = "title",
  linkKey = "redirect",
  selected,
  onTabChange
}) => {
  let [searchParams] = useSearchParams();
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
            <Link to={{ pathname: item[linkKey], search: new URLSearchParams(Object.fromEntries([...searchParams])).toString() }} key={item[idKey]}>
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