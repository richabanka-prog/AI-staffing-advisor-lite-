import React, { useState } from 'react';

import {
  SaveFiltersContainer,
  Header,
  Note,
  Body,
  Footer,
  Inputs,
  Label,
  InputContainer,
  Selections
} from "./styles"

import Icon from '../common/Icon';
import Button from '../common/Button';
import Tooltip from '../common/Tooltip';
import TextInput from '../common/TextInput';
import Checkbox from '../common/Checkbox';

const NOTE_TEXT = "This view will be saved with all the filters applied throughout the main dashboard and all the detailed insights"

const CHECKBOX_OPTIONS = [
  {
    name: "Make it my default view"
  },
  {
    name: "Make it private"
  }
]

const SaveFilters = ({
  title,
  onClose,
  onSubmit
}) => {
  const [name, setName] = useState("")
  const [selection, setSelection] = useState("")

  const handleSubmit = () => {
    onSubmit({
      name,
      selection,
      private: false,
      default: false
    })
  }

  const disabled = !name

  return (
    <SaveFiltersContainer>
      <Header>
        <span>{title}</span>
        <Icon name="close" width="14" height="14" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      <Note>
        {NOTE_TEXT}
      </Note>
      <Body>
        <Inputs>
          <InputContainer>
            <Label>View name <span style={{ color: "red" }}>&nbsp;*</span></Label>
            <TextInput
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </InputContainer>
          <InputContainer>
            <Label>Selection</Label>
            <TextInput
              value={selection}
              onChange={(e) => setSelection(e.target.value)}
            />
          </InputContainer>
        </Inputs>
        <Selections>
          {
            CHECKBOX_OPTIONS.map(option => (
              <Checkbox
                key={option?.name}
                id={option?.name}
                label={option?.name}
              // checked={!!selectedOptions?.find(s => s[idKey] === option[idKey])}
              // onChange={() => handleOnChange(option)}
              />
            ))
          }
        </Selections>
      </Body>
      <Footer>
        <Button
          text="Cancel"
          onClick={onClose}
        />
        <Tooltip text={disabled ? "Enter view name" : ""}>
          <Button
            text="Save view"
            type="submit"
            disabled={disabled}
            onClick={handleSubmit}
          />
        </Tooltip>
      </Footer>
    </SaveFiltersContainer>
  );
}

export default SaveFilters;
