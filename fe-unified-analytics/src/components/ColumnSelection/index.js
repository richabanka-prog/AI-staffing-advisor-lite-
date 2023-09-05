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
import Tooltip from '../common/Tooltip';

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

  const handleDimensionSelection = (dimens) => {
    const doesDateExist = dimens?.find(item => item.title === "Date")
    if (!doesDateExist) {
      setSelectedDimensions(dimens)
    } else {
      const prevDate = selectedDimensions.find(item => item.title === "Date")
      if (!prevDate) {
        setSelectedDimensions(dimens)
      } else {
        const options = doesDateExist.options.filter(item => item?.name !== selectedDimensions.find(item => item.title === "Date").options[0]?.name)
        if (!!options) {
          setSelectedDimensions([...dimens.filter(item => item.title !== "Date"), { ...doesDateExist, options }])
        }
      }
    }
  }

  useEffect(() => {
    if (!!selections?.dimensions?.length) {
      setSelectedDimensions(selections.dimensions)
    } else {
      setSelectedDimensions([])
    }
    if (!!selections?.metrics?.length) {
      setSelectedMetrics(selections.metrics)
    } else {
      setSelectedMetrics([])
    }
  }, [selections])

  const disabled = selectedDimensions.length === 0 || selectedMetrics.length === 0 || !metrics?.length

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
          onChange={handleDimensionSelection}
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
        <Tooltip text={disabled ? "Select atleast 1 column in each type" : ""}>
          <Button
            text="Apply changes"
            type="submit"
            disabled={disabled}
            onClick={handleSubmit}
          />
        </Tooltip>
      </Footer>
    </ColumnSelectionContainer>
  );
}

export default ColumnSelection;