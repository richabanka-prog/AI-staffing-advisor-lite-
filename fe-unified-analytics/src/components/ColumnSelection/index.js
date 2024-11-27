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
import Mixpanel from '../../services/MixPanel';
import Reorder from './Reorder';

import { COLUMN_ORDER } from '../../pages/Reports/helpers';

const ColumnSelection = ({
  dimensions,
  metrics,
  selections,
  onSubmit,
  onClose
}) => {
  const [selectedDimensions, setSelectedDimensions] = useState([])
  const [selectedMetrics, setSelectedMetrics] = useState([])
  const [columnOrder, setColumnOrder] = useState([])

  const handleSubmit = () => {
    onSubmit({
      dimensions: selectedDimensions,
      metrics: selectedMetrics,
      order: columnOrder
    })
    Mixpanel.trackEvent("Columns Selected", {
      Dimensions: selectedDimensions.map(dimension => ({
        [dimension.title]: dimension.options.map(option => option.name)
      })),
      Metrics: selectedMetrics.map(metric => ({
        [metric.title]: metric.options.map(option => option.name)
      }))
    });

  }

  const handleReset = () => {
    setSelectedDimensions([])
    setSelectedMetrics([])
  }

  const handleDimensionSelection = (dimens) => {
    const currentDate = dimens?.find(item => item.title === "Date")
    if (!currentDate) {
      setSelectedDimensions(dimens)
    } else if (currentDate.options.length === 1) {
      setSelectedDimensions(dimens)
    } else {
      const prevDate = selectedDimensions.find(item => item.title === "Date")
      const options = currentDate.options.filter(item => item?.name !== prevDate.options[0]?.name)
      if (!!options) {
        setSelectedDimensions([...dimens.filter(item => item.title !== "Date"), { ...prevDate, options }])
      }
    }
    setColumnOrder([
      {
        title: COLUMN_ORDER[0].title, options: dimens.flatMap(item => item.options)
      },
      {
        title: COLUMN_ORDER[1].title, options: selectedMetrics.flatMap(item => item.options)
      }
    ])
  }

  const handleMetricsSelection = (selection) => {
    setSelectedMetrics(selection)
    setColumnOrder([
      {
        title: COLUMN_ORDER[0].title, options: selectedDimensions.flatMap(item => item.options)
      },
      {
        title: COLUMN_ORDER[1].title, options: selection.flatMap(item => item.options)
      }
    ])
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
    if (!!selections?.order?.length) {
      setColumnOrder(selections.order)
    } else {
      setColumnOrder([])
    }
  }, [selections])

  const disabled = selectedDimensions.length === 0 || selectedMetrics.length === 0 || !metrics?.length

  return (
    <ColumnSelectionContainer>
      <Header>
        <Title>Manage columns</Title>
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
          onChange={handleMetricsSelection}
        />
        <Reorder
          title="Column Layout"
          frozen={selectedDimensions}
          scrolls={selectedMetrics}
          order={columnOrder}
          onChange={setColumnOrder}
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