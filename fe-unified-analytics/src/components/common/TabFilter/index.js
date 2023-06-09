import React from 'react';

import { TabFilterContainer, Option, Text } from './styles'
import Button from '../Button';

const TabFilter = ({ options, selected, onChange }) => {
  return (
    <TabFilterContainer>
      {
        !!options && options.map((option) => (
          <Button
            type={selected === option.key ? "submit" : "button"}
            key={option.key}
            text={option.display}
            onClick={() => {
              onChange(option.key);
            }}
          >
            {/* <Text>{filter.display}</Text> */}
          </Button>
        ))
      }
    </TabFilterContainer>
  );
}

export default TabFilter;
