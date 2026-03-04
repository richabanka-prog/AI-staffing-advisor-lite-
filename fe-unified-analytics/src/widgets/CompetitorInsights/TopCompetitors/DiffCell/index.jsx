import React, { useMemo } from 'react';

import {
  DiffCellContainer,
  DiffContainer,
  DiffValue,
  Value
} from './styles';

import Icon from '../../../../components/common/Icon';

import { parseData } from './helpers';

const DiffCell = ({
  data,
  config
}) => {
  const parsedData = useMemo(() => parseData(data, config), [data, config])

  return (
    <DiffCellContainer>
      <Value>{parsedData.value}</Value>
      <DiffContainer>
        {
          parsedData.diffIcon && (
            <>
              <Icon name={parsedData.diffIcon} height="5" width="10" />
              <DiffValue isPositive={parsedData.diffIcon === "greenUp"}>
                {parsedData.diffValue}
              </DiffValue>
            </>
          )
        }
      </DiffContainer>
    </DiffCellContainer>
  );
}

export default DiffCell;
