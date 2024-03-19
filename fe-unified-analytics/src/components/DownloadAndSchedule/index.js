import React, { useState, useEffect } from 'react';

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
  Selections,
  FrequencyContainer
} from "./styles"

import Icon from '../common/Icon';
import Button from '../common/Button';
import Tooltip from '../common/Tooltip';
import TextInput from '../common/TextInput';
import Switch from '../common/Switch';
import Dropdown from '../common/Dropdown';

import { EMAIL_LS_KEY, LOOKER_USER_ID_KEY } from '../../constants/AppConstants';

const NOTE_TEXT = "This view will be downloaded with all the filters applied throughout the main dashboard and all the detailed insights"

const FREQUENCY_OPTIONS = [
  {
    name: "Daily",
    value: "0 6 * * *"
  },
  {
    name: "Weekly",
    value: "0 6 * * *"
  },
  {
    name: "Monthly",
    value: "0 6 * * *"
  },
  {
    name: "Send now",
    value: "0 6 * * *"
  }
]

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const TIMINGS = ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"]

const DATES = Array.from({ length: 30 }, (_, i) => i + 1)

const DESTINATION_OPTIONS = [
  {
    name: "Email",
    value: "email"
  }
]

const DB_FORMAT_OPTIONS = [
  {
    name: "PDF",
    value: "wysiwyg_pdf"
  },
  {
    name: "CSV",
    value: "csv_zip"
  },
  {
    name: "PNG",
    value: "wysiwyg_png"
  }
]

const REPORT_FORMAT_OPTIONS = [
  {
    name: "CSV",
    value: "csv"
  },
]

const getCronExpression = ({ recurrence, time, day, date }) => {
  switch (recurrence.name) {
    case "Daily":
      return `* ${time.name.split(":")[0]} * * *`

    case "Weekly":
      return `* ${time.name.split(":")[0]} * * ${day.name}`

    case "Monthly":
      return `* ${time.name.split(":")[0]} ${date.name} * *`

    default:
      return ""
  }
}

const DownloadAndSchedule = ({
  mode = "download",
  type = "dashboard",
  selection,
  isLoading,
  onClose,
  onSubmit
}) => {
  const [name, setName] = useState("")
  const [isSchedule, toggleSchedule] = useState(false)
  const [formState, setFormState] = useState({
    frequency: {
      day: { name: DAYS[0], id: JSON.stringify(DAYS[0]) },
      date: { name: DATES[0], id: JSON.stringify(DATES[0]) },
      time: { name: TIMINGS[0], id: JSON.stringify(TIMINGS[0]) },
      recurrence: FREQUENCY_OPTIONS[0]
    },
    destination: DESTINATION_OPTIONS[0],
    format: type === "dashboard" ? DB_FORMAT_OPTIONS[0] : REPORT_FORMAT_OPTIONS[0]
  })

  const selectionText = Object.values(selection?.name || {})?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""

  const handleSubmit = () => {
    const email = localStorage.getItem(EMAIL_LS_KEY)
    const lookerUserId = localStorage.getItem(LOOKER_USER_ID_KEY)

    onSubmit({
      name,
      filters_string: `?${new URLSearchParams(selection.id).toString()}`,
      isSchedule,
      ...(isSchedule && {
        scheduled_plan_destination: [
          {
            type: formState.destination.value,
            address: email,
            format: formState.format.value
          }
        ],
        user_id: lookerUserId,
        once: formState.frequency.recurrence.name === FREQUENCY_OPTIONS[3].name,
        ...(formState.frequency.recurrence.name !== FREQUENCY_OPTIONS[3].name && { crontab: getCronExpression(formState.frequency) }),
      })
    })
  }

  useEffect(() => {
    setFormState(fs => ({
      ...fs,
      format: type === "dashboard" ? DB_FORMAT_OPTIONS[0] : REPORT_FORMAT_OPTIONS[0]
    }))
  }, [type])

  const FORMAT_OPTIONS = type === "dashboard" ? DB_FORMAT_OPTIONS : REPORT_FORMAT_OPTIONS
  const disabled = !name

  return (
    <DownloadAndScheduleContainer>
      <Header>
        <span>{mode === "download" ? "Download and schedule" : "Schedule"}</span>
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
            toggleSchedule(e.target.checked)
          }}
        />
        <Selections visible={isSchedule}>
          <FrequencyContainer>
            <InputContainer>
              <Label>Frequency</Label>
              <Dropdown
                options={FREQUENCY_OPTIONS.map(item => ({ ...item, id: JSON.stringify(item) }))}
                selected={formState.frequency.recurrence}
                valueKey="name"
                className="DownloadSchedule__dropdown"
                onChange={(opt) => {
                  setFormState(form => ({
                    ...form,
                    frequency: {
                      ...form.frequency,
                      recurrence: opt
                    }
                  }))
                }}
                customOptionsContainerStyle={{ maxHeight: "15vh", width: "100%" }}
              />
            </InputContainer>
            {
              (formState.frequency.recurrence.name === FREQUENCY_OPTIONS[2].name) && (
                <InputContainer>
                  <Label>Date</Label>
                  <Dropdown
                    options={DATES.map(item => ({ name: item, id: JSON.stringify(item) }))}
                    selected={formState.frequency.date}
                    valueKey="name"
                    className="DownloadSchedule__dropdown"
                    onChange={(opt) => {
                      setFormState(form => ({
                        ...form,
                        frequency: {
                          ...form.frequency,
                          date: opt
                        }
                      }))
                    }}
                    customOptionsContainerStyle={{ maxHeight: "15vh", width: "100%" }}
                  />
                </InputContainer>
              )
            }
            {
              (formState.frequency.recurrence.name === FREQUENCY_OPTIONS[1].name) && (
                <InputContainer>
                  <Label>Day</Label>
                  <Dropdown
                    options={DAYS.map(item => ({ name: item, id: JSON.stringify(item) }))}
                    selected={formState.frequency.day}
                    valueKey="name"
                    className="DownloadSchedule__dropdown"
                    onChange={(opt) => {
                      setFormState(form => ({
                        ...form,
                        frequency: {
                          ...form.frequency,
                          day: opt
                        }
                      }))
                    }}
                    customOptionsContainerStyle={{ maxHeight: "15vh", width: "100%" }}
                  />
                </InputContainer>
              )
            }
            {
              formState.frequency.recurrence.name !== FREQUENCY_OPTIONS[3].name && (
                <InputContainer>
                  <Label>Time</Label>
                  <Dropdown
                    options={TIMINGS.map(item => ({ name: item, id: JSON.stringify(item) }))}
                    selected={formState.frequency.time}
                    valueKey="name"
                    className="DownloadSchedule__dropdown"
                    onChange={(opt) => {
                      setFormState(form => ({
                        ...form,
                        frequency: {
                          ...form.frequency,
                          time: opt
                        }
                      }))
                    }}
                    customOptionsContainerStyle={{ maxHeight: "15vh", width: "100%" }}
                  />
                </InputContainer>
              )
            }
          </FrequencyContainer>
          <InputContainer>
            <Label>Destination</Label>
            <Dropdown
              options={DESTINATION_OPTIONS.map(item => ({ ...item, id: JSON.stringify(item) }))}
              selected={formState.destination}
              valueKey="name"
              className="DownloadSchedule__dropdown"
              onChange={(opt) => {
                setFormState(form => ({
                  ...form,
                  destination: opt
                }))
              }}
              customOptionsContainerStyle={{ width: "100%" }}
              dropdownButtonStyle={{ width: "100%", justifyContent: "space-between" }}
            />
          </InputContainer>
          <InputContainer>
            <Label>Format</Label>
            <Dropdown
              options={FORMAT_OPTIONS.map(item => ({ ...item, id: JSON.stringify(item) }))}
              selected={formState.format}
              valueKey="name"
              className="DownloadSchedule__dropdown"
              onChange={(opt) => {
                setFormState(form => ({
                  ...form,
                  format: opt
                }))
              }}
              customOptionsContainerStyle={{ maxHeight: "8vh", width: "100%" }}
              dropdownButtonStyle={{ width: "100%", justifyContent: "space-between" }}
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
            text={mode === "download" ? "Download and schedule" : "Schedule"}
            icon={isLoading && "loading"}
            className="loading-svg"
            type="submit"
            disabled={disabled || isLoading}
            onClick={handleSubmit}
          />
        </Tooltip>
      </Footer>
    </DownloadAndScheduleContainer>
  );
}

export default DownloadAndSchedule;
