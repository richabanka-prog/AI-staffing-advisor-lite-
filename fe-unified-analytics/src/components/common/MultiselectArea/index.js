import React, { useRef, useState } from 'react';

import {
  ContentWrapper,
  MultiselectContainer,
  MultiselectItem,
  SearchInput,
  Container,
  DropdownOptions,
  Option,
  OptionText,
  EmptySearchResult
} from './styles'

import Icon from '../Icon'
import Loader from '../Loader';
import useOnClickOutside from '../../../utils/useOnClickOutside';

const MultiselectArea = ({
  selections,
  suggestions,
  type = "input",
  isLoading,
  onSelect,
  onRemove,
  onTextChange
}) => {
  const [textInput, setTextInput] = useState("")
  const [isSuggestionOpen, toggleSuggestion] = useState(false)

  const suggestionsRef = useRef(null);

  const handleTextChange = (e) => {
    if (type === "input") {
      if (e.keyCode === 13) {
        onSelect(textInput)
        setTextInput("")
      } else {
        setTextInput(e.target.value)
      }
    } else if (type === "autocomplete") {
      setTextInput(e.target.value)
      onTextChange(e.target.value)
      if (e.target.value.length >= 2) {
        toggleSuggestion(true)
      }
    }
  }

  const handleOptionSelect = (option) => {
    onSelect(option)
    toggleSuggestion(false)
    setTextInput("")
  }

  useOnClickOutside(suggestionsRef, () => {
    toggleSuggestion(false)
  });

  return (
    <Container>
      <MultiselectContainer>
        <ContentWrapper>
          <SearchInput
            autoFocus
            type="text"
            placeholder={""}
            value={textInput}
            onKeyDown={handleTextChange}
            onChange={handleTextChange}
          />
          {
            !!selections.length && selections.map(selection => (
              <MultiselectItem key={selection}>
                {selection}
                <Icon name="close" width="10" height="10" onClick={() => onRemove(selection)} />
              </MultiselectItem>
            ))
          }
        </ContentWrapper>
        {
          isSuggestionOpen && (
            <DropdownOptions ref={suggestionsRef}>
              {
                isLoading && (
                  <EmptySearchResult>
                    <Loader size='small' />
                  </EmptySearchResult>
                )
              }
              {
                (suggestions.length > 0 && !isLoading) && (
                  suggestions.map((option) => (
                    <Option
                      key={option}
                      onClick={() => handleOptionSelect(option)}
                    >
                      <OptionText>{option}</OptionText>
                    </Option>
                  ))
                )
              }
              {
                (!isLoading && suggestions.length === 0) && (
                  <EmptySearchResult>No results found</EmptySearchResult>
                )
              }
            </DropdownOptions>
          )
        }
      </MultiselectContainer>
    </Container>
  );
}

export default MultiselectArea;