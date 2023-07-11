import React from 'react';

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

const OPTIONS = [
  {
    title: "Client",
    options: [
      { name: "Client name" },
      { name: "Client ID" }
    ]
  },
  {
    title: "Campaign",
    options: [
      { name: "Client name" },
      { name: "Client ID" }
    ]
  },
  {
    title: "Job group",
    options: [
      { name: "Client name" },
      { name: "Client ID" }
    ]
  },
  {
    title: "Publisher",
    options: [
      { name: "Day wise" },
      { name: "Week wise" },
      { name: "Month wise" }
    ]
  },
  {
    title: "Date",
    options: [
      { name: "Day wise" },
      { name: "Week wise" },
      { name: "Month wise" }
    ]
  }
]

const ColumnSelection = ({
  onSubmit,
  onClose
}) => {
  return (
    <ColumnSelectionContainer>
      <Header>
        <Title>Select columns</Title>
        <Icon name="close" width="16" height="16" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      <Body>
        <MultiselectList type="dimension" options={OPTIONS} title="Dimensions" max={3} />
        <MultiselectList type="metric" options={OPTIONS} title="Metrics" max={3} />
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
          onClick={onClose}
        />
      </Footer>
    </ColumnSelectionContainer>
  );
}

export default ColumnSelection;