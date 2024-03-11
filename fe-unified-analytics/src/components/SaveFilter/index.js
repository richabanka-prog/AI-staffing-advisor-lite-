import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  SaveFiltersContainer,
  Header,
  Note,
  Body,
  Footer,
  Inputs,
  Label,
  InputContainer,
  Selections,
  TextBox
} from "./styles"

import Icon from '../common/Icon';
import Button from '../common/Button';
import Tooltip from '../common/Tooltip';
import TextInput from '../common/TextInput';
import Checkbox from '../common/Checkbox';

import { LOOKER_FILTER_KEYS } from '../../constants/AppConstants';

const NOTE_TEXT = "This view will be saved with all the filters applied throughout the main dashboard and all the detailed insights"

const CHECKBOX_OPTIONS = [
  {
    name: "Make it my default view"
  },
  // {
  //   name: "Make it private"
  // }
]

const SaveFilters = ({
  title,
  selection,
  onClose,
  onSubmit
}) => {
  const [name, setName] = useState("")
  const [isDefault, toggleDefault] = useState(false)

  const selectionText = Object.values(selection.name)?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""

  const handleSubmit = () => {
    onSubmit({
      name,
      value: new URLSearchParams(selection.id).toString(),
      isDefault,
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
            <Label>Selection <span style={{ color: "red" }}>&nbsp;*</span></Label>
            <TextBox title={selectionText}>
              {selectionText}
            </TextBox>
          </InputContainer>
        </Inputs>
        <Selections>
          <Checkbox
            key={CHECKBOX_OPTIONS[0].name}
            id={CHECKBOX_OPTIONS[0].name}
            label={CHECKBOX_OPTIONS[0].name}
            checked={isDefault}
            onChange={() => toggleDefault(val => !val)}
          />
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
