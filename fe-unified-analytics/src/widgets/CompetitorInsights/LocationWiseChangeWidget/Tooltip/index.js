import React from 'react';

import Portal from './portal';
import UI from './UI';

const Tooltip = ({
  data,
  config,
  chart
}) => {
  console.log("in tooltip")
  return <Portal chart={chart}>
    {
      (formatterContext) => {
        console.log({ formatterContext })
        const { x, y } = formatterContext;
        const { xAxisTargetKey, xAxisValueKey, tooltipTargetKey, tooltipValueKey } = config
        const entry = data?.find(item => item[xAxisTargetKey]?.[xAxisValueKey] === x)
        const parsed = JSON.parse(entry?.[tooltipTargetKey]?.[tooltipValueKey] || "{}")
        const items = Object.entries(parsed).map(([label, value]) => ({ label, value }))
        return <UI title={x} items={items} />
      }
    }
  </Portal>
}

export default Tooltip;
