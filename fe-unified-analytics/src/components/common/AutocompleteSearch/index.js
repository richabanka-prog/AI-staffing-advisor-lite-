import React, { useEffect, useState } from 'react';

import {
  AutocompleteContainer,
  Header,
  Title,
  Body,
  Footer,
  Submit,
  FilterName
} from './styles'

import Icon from '../Icon'
import MultiselectArea from '../MultiselectArea';

const AutocompleteSearch = ({
  title,
  filters,
  className,
  onClose,
  onSubmit
}) => {
  const [expandedFilter, setExpandedFilter] = useState("")
  const [selections, setSelections] = useState(["Engineering Manager", "Engineering"])

  const handleSubmit = () => {
    onSubmit({
      key: title,
      matcher: expandedFilter,
      value: selections[0]
    })
  }

  useEffect(() => {
    if (!!filters?.length) {
      setExpandedFilter(filters[0].title)
    }
  }, [filters]);

  return (
    <AutocompleteContainer className={className}>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" width="16" height="16" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      <Body>
        {
          !!filters?.length && filters.map(item => (
            <>
              <FilterName
                selected={expandedFilter === item.title}
                onClick={() => {
                  setExpandedFilter(item.title)
                }}>{item.title}</FilterName>
              {
                expandedFilter === item.title && (
                  <MultiselectArea selections={selections} />
                )
              }
            </>
          ))
        }
      </Body>
      <Footer>
        <Submit onClick={handleSubmit}>DONE</Submit>
      </Footer>
    </AutocompleteContainer>
  );
}

export default AutocompleteSearch;