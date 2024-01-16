import React from 'react';

import { TabFilterContainer, Option, Text } from './styles'
import Tooltip from '../Tooltip';

const TabFilter = ({ options, selected, onChange, uiConfig }) => {
  return (
    <TabFilterContainer>
      {
        !!options && options.map((option) => (
          <Option
            active={selected.key === option.key}
            screenWidth={uiConfig?.width}
            key={option.key}
            onClick={() => {
              onChange(option);
            }}
          >
            <Tooltip text={option.display} position="top">
              <Text active={selected.key === option.key}>{option.display.length > 14 ? `${option.display.substring(0, 14)}...` : option.display}</Text>
            </Tooltip>
          </Option>
        ))
      }
    </TabFilterContainer>
  );
}

export default TabFilter;
