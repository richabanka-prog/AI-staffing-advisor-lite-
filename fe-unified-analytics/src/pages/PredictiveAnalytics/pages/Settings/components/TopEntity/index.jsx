import { useState, useEffect, useMemo, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

import {
  EmptyContainer,
  TopEntityContainer,
  Header,
  Title,
  Body,
  SectionContainer,
  Section,
  Option,
  OrderNo,
} from "./styles";

import EmptyText from '../../../../../../components/common/EmptyText';
import Icon from '../../../../../../components/common/Icon';
import SearchBox from "../../../../../../components/common/SearchBox";
import MultiSelect from "../../../../../../components/common/Multiselect";
import useOnClickOutside from "../../../../../../utils/useOnClickOutside";

const TopEntity = ({
  type = "client",
  value,
  suggestions = [],
  onChange
}) => {
  const [searchText, setSearchText] = useState("")
  const [isMultiSelectOpen, toggleMultiSelect] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState([])

  const wrapperRef = useRef(null)

  const entityKey = type === "client" ? "client" : "costCenter"

  const multiSelectOptions = useMemo(() => {
    return [...new Set(suggestions?.[entityKey])]
      ?.filter(Boolean)
      ?.filter(item => item.toLowerCase().includes(searchText.toLowerCase()))
      ?.map(item => ({ id: item, name: item }))
  }, [searchText, JSON.stringify(suggestions), entityKey])

  const onReorder = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceOption = selectedOptions[source.index];
    let selected = [...selectedOptions];
    selected.splice(source.index, 1); // Remove from source
    selected.splice(destination.index, 0, sourceOption); // Insert at destination
    onChange(selected?.map(item => item.name))
  }

  const handleMultiSelectChange = (options = []) => {
    setSearchText("")
    toggleMultiSelect(false)
    onChange(options?.map(item => item.name))
  }

  useEffect(() => {
    console.log("setting selected options value")
    setSelectedOptions(value?.map(item => ({ id: item, name: item })))
  }, [JSON.stringify(value)])

  useOnClickOutside(wrapperRef, () => {
    if (isMultiSelectOpen) {
      toggleMultiSelect(false)
    }
  });

  const label = type === "client" ? "clients" : "cost centers"

  return (
    <TopEntityContainer>
      <Header>
        <Title>
          Select {label}(max 10)
        </Title>
        <div ref={wrapperRef} >
          <SearchBox
            placeholder={`Search ${label}`}
            value={searchText}
            clearIcon={true}
            autoFocus={false}
            onChange={setSearchText}
            onClick={() => {
              if (!isMultiSelectOpen) {
                toggleMultiSelect(true)
              }
            }}
          />
          {
            isMultiSelectOpen && (
              <MultiSelect
                options={multiSelectOptions}
                selected={selectedOptions}
                max={10}
                showSelectedAtTop={true}
                className="EntityMultiSelect"
                onSubmit={handleMultiSelectChange}
                onClose={() => { }}
              />
            )
          }
        </div>
      </Header>
      <Body>
        <DragDropContext onDragEnd={onReorder}>
          <SectionContainer>
            <Droppable
              key={type}
              droppableId={type}
            >
              {
                (provided) => (
                  <Section
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                  >
                    {
                      !!selectedOptions?.length && selectedOptions?.map((item, index) => (
                        <Draggable
                          key={item.id}
                          draggableId={item?.id}
                          index={index}
                        >
                          {
                            (provided) => (
                              <Option
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                  <OrderNo>
                                    {index + 1}
                                  </OrderNo>
                                  {item.name || ""}
                                </div>
                                <Icon name="activeDragAndDrop" />
                              </Option>
                            )
                          }
                        </Draggable>
                      ))
                    }
                    {
                      !selectedOptions?.length && (
                        <EmptyContainer>
                          <EmptyText text={`No ${label} selected`} />
                        </EmptyContainer>
                      )
                    }
                    {provided.placeholder}
                  </Section>
                )
              }
            </Droppable>
          </SectionContainer>
        </DragDropContext>
      </Body>
    </TopEntityContainer>
  );
}

export default TopEntity;