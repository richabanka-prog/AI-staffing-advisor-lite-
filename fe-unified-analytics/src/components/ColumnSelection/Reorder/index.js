import React, { useEffect, useMemo, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

import {
  ReorderContainer,
  Header,
  Section,
  SectionTitle,
  SectionBody,
  SectionContainer,
  EmptyContainer,
  Option
} from './styles'

import Loader from '../../common/Loader'
import Icon from '../../common/Icon';

const Reorder = ({
  title,
  valueKey = "name",
  frozen = [],
  scrolls = [],
  order,
  onChange
}) => {
  const [options, setOptions] = useState([])

  const onReorder = (result) => {
    const { source, destination } = result
    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return
    if (source.droppableId === destination.droppableId) {
      const sectionIndex = options.findIndex(item => item.title === source.droppableId)
      const targetOption = options.find(item => item.title === source.droppableId)?.options[source.index]
      const targetSection = options.find(item => item.title === source.droppableId)
      targetSection.options.splice(source.index, 1)
      const newTargetSection = {
        ...targetSection,
        options: [
          ...targetSection.options.slice(0, destination.index),
          targetOption,
          ...targetSection.options.slice(destination.index),
        ]
      }
      setOptions([
        ...options.slice(0, sectionIndex),
        newTargetSection,
        ...options.slice(sectionIndex + 1),
      ])
      return
    }

    const sourceSection = options.find(item => item.title === source.droppableId)
    const destinationSection = options.find(item => item.title === destination.droppableId)
    const newSourceSection = {
      ...sourceSection,
      options: [
        ...sourceSection.options.slice(0, source.index),
        ...sourceSection.options.slice(source.index + 1),
      ]
    }
    const newDestinationSection = {
      ...destinationSection,
      options: [
        ...destinationSection.options.slice(0, destination.index),
        sourceSection.options[source.index],
        ...destinationSection.options.slice(destination.index),
      ]
    }
    setOptions([
      [newSourceSection, newDestinationSection].find(item => item.title === "Frozen"),
      [newSourceSection, newDestinationSection].find(item => item.title === "Scrolls"),
    ])
  }

  useEffect(() => {
    if (!order?.length) {
      if (!!frozen?.length && !!scrolls?.length) {
        setOptions([
          { title: "Frozen", options: frozen.flatMap(item => item.options) },
          { title: "Scrolls", options: scrolls.flatMap(item => item.options) }
        ])
        return
      }
    } else if (!!order?.length) {
      setOptions(order)
    }
  }, [frozen, scrolls, order])

  useEffect(() => {
    onChange(options)
  }, [options, onChange])

  return (
    <ReorderContainer>
      <Header>
        <span>{title}</span>
      </Header>
      <DragDropContext onDragEnd={onReorder}>
        <SectionContainer>
          {
            !!options?.length && options.map((option, index) => (
              <Droppable
                key={option.title}
                droppableId={option.title}
                index={index}
              >
                {
                  (provided) => (
                    <Section
                      key={option.title}
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                    >
                      <SectionTitle>
                        {option.title}
                      </SectionTitle>
                      <SectionBody>
                        {
                          !!option.options.length && option.options.map((item, index) => (
                            <Draggable
                              key={item[valueKey]}
                              draggableId={item[valueKey]}
                              index={index}
                            >
                              {
                                (provided, snapshot) => (
                                  <Option
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                  // isDragging={snapshot.isDragging}
                                  >
                                    <Icon name="activeDragAndDrop" />
                                    {item[valueKey]}
                                  </Option>
                                )
                              }
                            </Draggable>
                          ))
                        }
                      </SectionBody>
                      {provided.placeholder}
                    </Section>
                  )
                }
              </Droppable>
            ))
          }
          {/* {
            !options?.length && (
              <EmptyContainer className='Empty'>
                <Loader size='small' />
              </EmptyContainer>
            )
          } */}
        </SectionContainer>
      </DragDropContext>
    </ReorderContainer>
  );
}

export default Reorder;
