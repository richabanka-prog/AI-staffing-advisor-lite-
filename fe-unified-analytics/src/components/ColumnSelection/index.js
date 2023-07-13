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

const DIMENSION_OPTIONS = [
  {
    title: "Client",
    options: [
      { id: 1, name: "Client name" },
      { id: 2, name: "Client ID" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { id: 3, name: "Campaigb name" },
      { id: 4, name: "Campaigb ID" }
    ]
  },
  {
    title: "Job group",
    options: [
      { id: 5, name: "Job group name" },
      { id: 6, name: "Job group ID" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { id: 7, name: "Publisher name" },
      { id: 8, name: "Publisher ID" }
    ]
  },
  {
    title: "Date",
    options: [
      { id: 10, name: "Day wise" },
      { id: 11, name: "Week wise" },
      { id: 12, name: "Month wise" }
    ]
  }
]

const METRIC_OPTIONS = [
  {
    title: "Clicks",
    options: [
      { id: 13, name: "Sponsored clicks" },
      { id: 14, name: "Total clicks " },
    ]
  },
  {
    title: "Applies",
    options: [
      { id: 15, name: "Sponsored applies" },
      { id: 16, name: "Total applies " },
    ]
  },
  {
    title: "Hires",
    options: [
      { id: 17, name: "Sponsored hires" },
      { id: 18, name: "Total hires " },
    ]
  }
]

const ColumnSelection = ({
  selections,
  onSubmit,
  onClose
}) => {
  const [dimensions, setDimensions] = useState([])
  const [metrics, setMetrics] = useState([])

  const handleSubmit = () => {
    onSubmit({
      dimensions,
      metrics
    })
  }

  useEffect(() => {
    if (!!selections?.dimensions?.length) {
      setDimensions(selections.dimensions)
    }
    if (!!selections?.metrics?.length) {
      setMetrics(selections.metrics)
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
          options={DIMENSION_OPTIONS}
          value={dimensions}
          title="Dimensions"
          max={3}
          onChange={(dimension) => setDimensions(dimension)}
        />
        <MultiselectList
          type="metric"
          options={METRIC_OPTIONS}
          value={metrics}
          title="Metrics"
          max={5}
          onChange={(metric) => setMetrics(metric)}
        />
      </Body>
      <Footer>
        <Button
          text="Reset"
          onClick={onClose}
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