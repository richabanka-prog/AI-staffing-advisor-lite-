import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  DownloadAndScheduleContainer,
  Header,
  Note,
  Body,
  Footer,
  Inputs,
  Label,
  InputContainer,
  TextBox,
  Selections
} from "./styles"

import Icon from '../common/Icon';
import Button from '../common/Button';
import Tooltip from '../common/Tooltip';
import TextInput from '../common/TextInput';
import Switch from '../common/Switch';
import Dropdown from '../common/Dropdown';

import { EMAIL_LS_KEY, LOOKER_FILTER_KEYS, LOOKER_USER_ID_KEY } from '../../constants/AppConstants';

const NOTE_TEXT = "This view will be downloaded with all the filters applied throughout the main dashboard and all the detailed insights"

const FREQUENCY_OPTIONS = [
  {
    name: "Weekly",
    value: "0 6 * * *"
  },
  {
    name: "Monthly",
    value: "0 6 * * *"
  },
  {
    name: "Quarterly",
    value: "0 6 * * *"
  }
]

const DESTINATION_OPTIONS = [
  {
    name: "Email",
    value: "email"
  }
]

const FORMAT_OPTIONS = [
  {
    name: "PDF",
    value: "pdf"
  },
  {
    name: "CSV",
    value: "csv"
  },
  {
    name: "PNG",
    value: "png"
  }
]

const DownloadAndSchedule = ({
  selection,
  onClose,
  onSubmit
}) => {
  const [name, setName] = useState("")
  const [isSchedule, toggleSchedule] = useState(false)
  const [formState, setFormState] = useState({
    frequency: FREQUENCY_OPTIONS[0],
    destination: DESTINATION_OPTIONS[0],
    format: FORMAT_OPTIONS[0]
  })

  const selectionText = Object.values(selection.name)?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""

  const handleSubmit = () => {
    const email = localStorage.getItem(EMAIL_LS_KEY)
    const lookerUserId = localStorage.getItem(LOOKER_USER_ID_KEY)

    onSubmit({
      name,
      filterString: new URLSearchParams(selection.id).toString(),
      isSchedule,
      ...(isSchedule && {
        "scheduled_plan_destination": [
          {
            type: formState.destination.value,
            email,
            format: formState.format.value
          }
        ],
        lookerUserId,
        crontab: formState.frequency.value,
      })
    })
  }

  const disabled = !name

  return (
    <DownloadAndScheduleContainer>
      <Header>
        <span>Download and Schedule</span>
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
        <Switch
          value={isSchedule}
          label="Schedule"
          onChange={(e) => {
            console.log("change", e)
            toggleSchedule(e.target.checked)
          }}
        />
        <Selections visible={isSchedule}>
          <InputContainer>
            <Label>Frequency</Label>
            <Dropdown
              options={FREQUENCY_OPTIONS.map(item => ({ ...item, id: JSON.stringify(item) }))}
              selected={formState.frequency}
              valueKey="name"
              onChange={(opt) => {
                setFormState(form => ({
                  ...form,
                  frequency: opt
                }))
              }}
            />
          </InputContainer>
          <InputContainer>
            <Label>Destination</Label>
            <Dropdown
              options={DESTINATION_OPTIONS.map(item => ({ ...item, id: JSON.stringify(item) }))}
              selected={formState.destination}
              valueKey="name"
              onChange={(opt) => {
                setFormState(form => ({
                  ...form,
                  destination: opt
                }))
              }}
            />
          </InputContainer>
          <InputContainer>
            <Label>Format</Label>
            <Dropdown
              options={FORMAT_OPTIONS.map(item => ({ ...item, id: JSON.stringify(item) }))}
              selected={formState.format}
              valueKey="name"
              onChange={(opt) => {
                setFormState(form => ({
                  ...form,
                  format: opt
                }))
              }}
            />
          </InputContainer>
        </Selections>
      </Body>
      <Footer>
        <Button
          text="Cancel"
          onClick={onClose}
        />
        <Tooltip text={disabled ? "Enter view name" : ""}>
          <Button
            text="Download and schedule"
            type="submit"
            disabled={disabled}
            onClick={handleSubmit}
          />
        </Tooltip>
      </Footer>
    </DownloadAndScheduleContainer>
  );
}

export default DownloadAndSchedule;
