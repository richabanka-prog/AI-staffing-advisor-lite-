import React, { useRef, useState, useEffect } from 'react';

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
import useDebounce from '../../../utils/useDebounce';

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
  const debouncedInputValue = useDebounce(textInput, 600);
  const [isSuggestionOpen, toggleSuggestion] = useState(false)

  const suggestionsRef = useRef(null);
  const contentRef = useRef(null)

  const handleTextChange = (e) => {
    if (type === "input") {
      if (e.keyCode === 13) {
        onSelect(textInput)
        setTextInput("")
        const textarea = contentRef.current;
        textarea.scrollTop = textarea.scrollHeight;
      } else {
        setTextInput(e.target.value)
      }
    } else if (type === "autocomplete") {
      setTextInput(e.target.value)
    }
  }

  useEffect(() => {
    if (type === "autocomplete") {
      onTextChange(debouncedInputValue)
      if (debouncedInputValue.length > 2) {
        toggleSuggestion(true)
      }
    }
  }, [debouncedInputValue])

  const handleOptionSelect = (option) => {
    onSelect(option)
    toggleSuggestion(false)
    setTextInput("")
  }

  useOnClickOutside(suggestionsRef, () => {
    toggleSuggestion(false)
  });

  const getSuggestListClassName = (length) => {
    if (length <= 3) {
      return `suggestionList${length}`;
    }
    return "suggestionList4";
  };

  return (
    <Container>
      <MultiselectContainer>
        <ContentWrapper ref={contentRef}>
          {
            !!selections.length && selections.map(selection => (
              <MultiselectItem key={selection}>
                {selection}
                <Icon name="close" width="10" height="10" onClick={() => onRemove(selection)} />
              </MultiselectItem>
            ))
          }
          <SearchInput
            autoFocus
            type="text"
            placeholder={""}
            value={textInput}
            onKeyDown={handleTextChange}
            onChange={handleTextChange}
          />
        </ContentWrapper>
        {
          isSuggestionOpen && (
            <DropdownOptions className={suggestions.length > 0 && !isLoading ? getSuggestListClassName(suggestions.length) : ''} ref={suggestionsRef}>
              {
                isLoading && (
                  <EmptySearchResult className='Empty'>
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
                  <EmptySearchResult className='Empty'>No results found</EmptySearchResult>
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