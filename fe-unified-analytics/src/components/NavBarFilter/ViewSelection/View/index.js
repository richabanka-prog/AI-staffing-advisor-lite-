import React, { useEffect, useRef, useState } from 'react';

import {
  ViewContainer,
  Selections,
  OptionsContainer,
  ContentContainer,
  EditContainer,
  TextContainer
} from "./styles";

import Title from '../../../common/Title';
import Icon from '../../../common/Icon';
import OptionsList from '../../../common/OptionsList';
import TextInput from '../../../common/TextInput';
import Button from '../../../common/Button';
import Tooltip from '../../../common/Tooltip';
import Loader from '../../../common/Loader';

import useOnClickOutside from '../../../../utils/useOnClickOutside';

const OPTIONS = [
  { title: "Edit", icon: "edit" },
  { title: "Delete", icon: "delete" }
]

const View = ({
  view = null,
  loadingStates,
  onOptionChange,
}) => {
  const [isOptionsDropdownOpen, toggleOptionsDropdown] = useState(false)
  const [isEditing, toggleEditing] = useState(false)
  const [textInput, setTextInput] = useState("")

  const optionsRef = useRef(null)

  const handleOptionSelect = (opt) => {
    switch (opt.title.toLocaleLowerCase()) {
      case "edit":
        toggleEditing(true)
        break

      case "delete":
        onOptionChange("delete", view)
        break

      default:
        onOptionChange("select")
        break
    }
    toggleOptionsDropdown(false)
  }

  useEffect(() => {
    if (isEditing && !!view?.name) {
      setTextInput(view.name)
    }
  }, [isEditing, view])

  useOnClickOutside(optionsRef, () => {
    toggleOptionsDropdown(false)
  });

  const selectionText = (() => {
    if (!!view?.value) {
      return view.value?.split("&")?.map(item => item.split("=")[1])?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""
    }
    return ""
  })()

  return (
    <ViewContainer onClick={() => {
      onOptionChange("select", view)
    }}>
      <ContentContainer>
        <Selections>
          {selectionText}
        </Selections>
        {
          !isEditing && (
            <Title text={view?.name || ""} />
          )
        }
        {
          isEditing && (
            <EditContainer>
              <TextContainer>
                <TextInput
                  className="View__text_input"
                  value={textInput}
                  disabled={!!loadingStates?.edit || !!loadingStates?.delete}
                  onChange={(e) => setTextInput(e.target.value)}
                />
              </TextContainer>
              {
                (!!loadingStates?.edit || !!loadingStates?.delete) && (
                  <Loader size="small" />
                )
              }
              {
                !loadingStates?.edit && !loadingStates?.delete && (
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <Tooltip text="Submit">
                      <Button icon="tick" className="View__edit_button" onClick={() => onOptionChange("edit", { ...view, name: textInput })} />
                    </Tooltip>
                    <Tooltip text="Cancel">
                      <Button icon="close" className="View__edit_button" onClick={() => toggleEditing(false)} />
                    </Tooltip>
                  </div>
                )
              }
            </EditContainer>
          )
        }
      </ContentContainer>
      <OptionsContainer onClick={(e) => {
        e.stopPropagation()
        toggleOptionsDropdown(!isOptionsDropdownOpen)
      }} >
        <Icon name="three-dots" alt="option" />
        {
          isOptionsDropdownOpen && (
            <OptionsList
              ref={optionsRef}
              className="View__options"
              options={OPTIONS}
              idKey="title"
              onSelect={handleOptionSelect}
            />
          )
        }
      </OptionsContainer>
    </ViewContainer>
  );
}

export default View;
