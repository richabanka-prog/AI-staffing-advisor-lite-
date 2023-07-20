import React, { useEffect, useState } from 'react';

import {
  ColumnSelectionContainer,
  Header,
  Title,
  Footer,
  Body
} from './styles'

import Icon from '../common/Icon'
import Button from '../common/Button'
import MultiselectList from '../common/MultiselectList';

const ColumnSelection = ({
  dimensions,
  metrics,
  selections,
  onSubmit,
  onClose
}) => {
  const [selectedDimensions, setSelectedDimensions] = useState([])
  const [selectedMetrics, setSelectedMetrics] = useState([])

  const handleSubmit = () => {
    onSubmit({
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
    })
  }

  const handleReset = () => {
    setSelectedDimensions([])
    setSelectedMetrics([])
  }

  useEffect(() => {
    if (!!selections?.dimensions?.length) {
      setSelectedDimensions(selections.dimensions)
    }
    if (!!selections?.metrics?.length) {
      setSelectedMetrics(selections.metrics)
    }
  }, [selections])

  return (
    <ColumnSelectionContainer>
      <Header>
        <Title>Select columns</Title>
        <Icon name="close" width="16" height="16" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      <Body>
        <MultiselectList
          type="dimension"
          options={dimensions}
          value={selectedDimensions}
          title="Dimensions"
          max={3}
          onChange={(dimension) => setSelectedDimensions(dimension)}
        />
        <MultiselectList
          type="metric"
          options={metrics}
          value={selectedMetrics}
          title="Metrics"
          max={5}
          onChange={(metric) => setSelectedMetrics(metric)}
        />
      </Body>
      <Footer>
        <Button
          text="Reset"
          onClick={handleReset}
        />
        <Button
          text="Apply changes"
          type="submit"
          // disabled={selected.length === 0 || (filterConfig.selectMax && selected.length !== filterConfig.maxSelection)}
          onClick={handleSubmit}
        />
      </Footer>
    </ColumnSelectionContainer>
  );
}

export default ColumnSelection;