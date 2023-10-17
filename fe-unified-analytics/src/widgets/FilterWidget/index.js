import React, { useEffect, useMemo, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

import {
  FilterWidgetContainer,
  Header,
  GroupContainer,
  GroupTitle,
  Option,
  Options,
  Selection,
  Footer,
  EmptyContainer,
  Body,
  DragAndDropIconContainer,
  BlankLine,
} from "./styles";

import Checkbox from "../../components/common/Checkbox";
import EmptyText from "../../components/common/EmptyText";
import Button from "../../components/common/Button";
import RadioButton from "../../components/common/RadioButton";
import Title from "../../components/common/Title";
import Icon from "../../components/common/Icon";

import { HIRING_FUNNEL_CONFIG_HOME } from "../../constants/AppConstants";

const getGroups = (data, config) => {
  return Object.values(
    data.reduce((acc, item) => {
      const groupName = item["filter_data.attribute_group"];
      const attributeName = item["filter_data.attributes"];

      acc[groupName] = acc[groupName] || { name: groupName, options: [] };
      acc[groupName]["inputType"] = config.inputType;
      acc[groupName].options.push({ displayValue: attributeName });

      return acc;
    }, {})
  );
};

const getInitialFilterGroups = (data, config) => {
  if (data?.length && !!config) {
    return getGroups(data, config)
  }
  return [];
};

const FilterWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  dashboardKey,
}) => {
  const [selected, setSelected] = useState([]);
  const [filtersAfterApply, setFiltersAfterApply] = useState(filters);

  const initialFilterGroups = getInitialFilterGroups(data, config)

  const [filterGroups, setFilterGroups] = useState(initialFilterGroups);
  const [filterGroupsAfterApply, setFilterGroupsAfterApply] =
    useState(initialFilterGroups);

  const handleSelect = (option) => {
    if (!selected.includes(option)) {
      setSelected((sel) => [...sel, option]);
    } else {
      setSelected((sel) => sel.filter((item) => item !== option));
    }
  };

  const onSubmit = () => {
    const final = [];
    if (!!filterGroups.length) {
      filterGroups.forEach((item) => {
        item.options.forEach((option) => {
          if (selected.includes(option.displayValue)) {
            final.push(option.displayValue);
          }
        });
      });
    } else {
      config.options.forEach((item) => {
        if (selected.includes(item.displayValue)) {
          final.push(item.displayValue);
        }
      });
    }
    if (onFilterChange) {
      if (config.updateFilterOnSubmit) {
        let payload = null;
        if (config.combineFilterValues) {
          payload = {
            [config.filtersToUpdate[0].name]: final.join(","),
          };
        } else {
          payload = {
            ...config.filtersToUpdate.reduce(
              (acc, lf, index) => ({
                ...acc,
                [lf.name]: final[index],
              }),
              {}
            ),
          };
        }
        if (dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey) {
          payload["sortOrder"] = final.join(",");
          for (let index = 0; index < final.length; index++) {
            payload[`row${index + 1}`] = final[index];
          }
        }
        setFiltersAfterApply(final);
        const filterGroupsCopy = JSON.parse(JSON.stringify(filterGroups));
        setFilterGroups(filterGroupsCopy);
        setFilterGroupsAfterApply(filterGroupsCopy);
        onFilterChange(payload);
      }
    }
  };

  const handleRadioButtonSelect = (option) => {
    const payload = {
      [config.filtersToUpdate[0].name]: option,
    };
    setSelected([option]);
    onFilterChange(payload);
  };

  const onReset = () => {
    setSelected(filtersAfterApply);
    setFilterGroups(filterGroupsAfterApply);
  };

  useEffect(() => {
    console.time("perf::filter-start");
  }, []);

  useEffect(() => {
    if (config?.maxSelection && selected.length === 0) {
      if (
        Array.isArray(filterGroups) &&
        filterGroups.length &&
        config.inputType === "checkbox"
      ) {
        const select = filterGroups
          .reduce((accumulator, group) => {
            return accumulator.concat(
              group.options.map((item) => item.displayValue)
            );
          }, [])
          .filter(Boolean)
          .slice(0, config.maxSelection);
        setSelected(select);
        console.timeEnd("perf::filter-start");
        const final = [];
        filterGroups.forEach((item) => {
          item.options.forEach((option) => {
            if (select.includes(option.displayValue)) {
              final.push(option.displayValue);
            }
          });
        });
        if (config?.updateFilterOnSubmit) {
          let payload = null;
          if (config?.combineFilterValues) {
            payload = {
              [config?.filtersToUpdate[0].name]: final.join(","),
            };
            setFiltersAfterApply(final);
          }
          if (dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey) {
            payload["sortOrder"] = final.join(",");
            for (let index = 0; index < final.length; index++) {
              payload[`row${index + 1}`] = final[index];
            }
          }
          onFilterChange(payload);
        }
      }
    }
    if (!!config?.getInitFiltersFromData && !!filterGroups.length) {
      const allOptions = filterGroups
        .reduce((accumulator, group) => {
          return accumulator.concat(
            group.options.map((item) => item.displayValue)
          );
        }, [])
        .filter(Boolean);
      const initFilters = allOptions.filter((item) => filters.includes(item));
      setSelected(initFilters);
      setFiltersAfterApply(initFilters);
      console.timeEnd("perf::filter-start");
    }
  }, [
    config?.maxSelection,
    config?.getInitFiltersFromData,
    config?.options,
    filters,
  ]);

  const isInitialAndCurrentFiltersSame = useMemo(() => {
    if (!filtersAfterApply || !selected) {
      return false;
    }

    const initialFiltersString = filtersAfterApply.slice().join(", ");
    const selectedFiltersString = selected.slice().join(", ");
    return initialFiltersString === selectedFiltersString;
  }, [selected, filtersAfterApply]);

  const isPreSelectedItem = (displayValue) => {
    if (!filtersAfterApply) {
      return false;
    }
    return filtersAfterApply.includes(displayValue);
  };

  const onDragEnd = (result, key) => {
    if (
      !result.destination ||
      dashboardKey !== HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey
    ) {
      return;
    }

    if (key) {
      // for grouped checkboxes
      const { source, destination } = result;

      const filterGroupsCopy = JSON.parse(JSON.stringify(filterGroups))

      // Find the source and destination groups
      const sourceGroup = filterGroupsCopy.find(
        (group) => group.name === source.droppableId
      );
      const destinationGroup = filterGroupsCopy.find(
        (group) => group.name === destination.droppableId
      );

      if (!sourceGroup || !destinationGroup) {
        return; // Invalid source or destination
      }

      // Get the dragged option
      const draggedOption = sourceGroup.options[source.index];

      // Remove the dragged option from the source group
      sourceGroup.options.splice(source.index, 1);

      // Insert the dragged option into the destination group
      destinationGroup.options.splice(destination.index, 0, draggedOption);

      const final = [];

      filterGroupsCopy.forEach((item) => {
        item.options.forEach((option) => {
          if (selected.includes(option.displayValue)) {
            final.push(option.displayValue);
          }
        });
      });
      setSelected(final);
      setFilterGroups(filterGroupsCopy);
    }
  };

  const isDragAndDropEnabled =
    dashboardKey === HIRING_FUNNEL_CONFIG_HOME.viewMoreDbKey;

    console.log('selected, filtersAfterApply, filterGroupsAfterApply', selected, filtersAfterApply, filterGroupsAfterApply)

  return (
    <FilterWidgetContainer>
      <Header addBottomPadding={config.inputType === "radio"}>
        <Title text={!!config?.title ? config.title : ""} />
        {!!config?.selectionText && (
          <Selection>{config.selectionText}</Selection>
        )}
      </Header>
      {data?.length && config.inputType === "radio" && <BlankLine />}
      {!data?.length && (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      )}
      <Body>
        {!!data?.length &&
          filterGroups.length &&
          filterGroups.map((item) => (
            <GroupContainer key={item.name}>
              {item.name && item?.options?.length ? (
                <GroupTitle>{item.name}</GroupTitle>
              ) : null}
              <DragDropContext
                onDragEnd={(result) => onDragEnd(result, item.name)}
              >
                <Droppable
                  droppableId={item.name}
                  isDropDisabled={!isDragAndDropEnabled}
                >
                  {(provided) => (
                    <Options
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                    >
                      {!!item?.options &&
                        item.options.map((option, index) => (
                          <Draggable
                            key={option.displayValue}
                            draggableId={option.displayValue}
                            index={index}
                          >
                            {(provided, snapshot) =>
                              config?.inputType === "checkbox" ? (
                                <Option
                                  key={option.displayValue}
                                  ref={provided.innerRef}
                                  isHiringFunnelViewMore={isDragAndDropEnabled}
                                  className={
                                    snapshot.isDragging ? "isDraging" : ""
                                  }
                                  {...provided.draggableProps}
                                >
                                  <Checkbox
                                    type={item.inputType}
                                    id={option.displayValue}
                                    label={option.displayValue}
                                    checked={selected.includes(
                                      option.displayValue
                                    )}
                                    name={item.name}
                                    disabled={
                                      !selected.includes(option.displayValue) &&
                                      selected.length ===
                                      config?.maxSelection
                                    }
                                    onChange={() =>
                                      handleSelect(option.displayValue)
                                    }
                                    isPreSelected={isPreSelectedItem(
                                      option.displayValue
                                    )}
                                  />
                                  <DragAndDropIconContainer
                                    {...provided.dragHandleProps}
                                    isDragging={snapshot.isDragging}
                                    shouldShow={isDragAndDropEnabled}
                                  >
                                    <Icon
                                      name={snapshot.isDragging
                                        ? "activeDragAndDrop"
                                        : "dragAndDrop"}
                                      alt="Drag and Drop icon"
                                    />
                                  </DragAndDropIconContainer>
                                </Option>
                              ) : (
                                <Option
                                  key={option.displayValue}
                                  ref={provided.innerRef}
                                  isRadioType={true}
                                >
                                  <RadioButton
                                    id={option.displayValue}
                                    label={option.displayValue}
                                    checked={selected.includes(
                                      option.displayValue
                                    )}
                                    name={option.displayValue}
                                    disabled={
                                      !selected.includes(option.displayValue) &&
                                      selected.length ===
                                      config?.maxSelection
                                    }
                                    onChange={() =>
                                      handleRadioButtonSelect(
                                        option.displayValue
                                      )
                                    }
                                  />
                                </Option>
                              )
                            }
                          </Draggable>
                        ))}
                      {provided.placeholder}
                    </Options>
                  )}
                </Droppable>
              </DragDropContext>
            </GroupContainer>
          ))}
        {!!data?.length && !filterGroups && !!config?.options && (
          <Options>
            {config.options.map((option) => (
              <Option
                key={option.displayValue}
                isRadioType={config.inputType === "radio"}
              >
                {config?.inputType === "checkbox" ? (
                  <Checkbox
                    id={option.displayValue}
                    label={option.displayValue}
                    checked={selected.includes(option.displayValue)}
                    name={option.displayValue}
                    disabled={
                      !selected.includes(option.displayValue) &&
                      selected.length === config?.maxSelection
                    }
                    onChange={() => handleSelect(option.displayValue)}
                    isPreSelected={isPreSelectedItem(option.displayValue)}
                  />
                ) : (
                  <RadioButton
                    id={option.displayValue}
                    label={option.displayValue}
                    checked={selected.includes(option.displayValue)}
                    name={option.displayValue}
                    disabled={
                      !selected.includes(option.displayValue) &&
                      selected.length === config?.maxSelection
                    }
                    onChange={() =>
                      handleRadioButtonSelect(option.displayValue)
                    }
                  />
                )}
              </Option>
            ))}
          </Options>
        )}
      </Body>
      {data?.length > 0 && config?.inputType === "checkbox" && (
        <Footer>
          <Button
            text="Reset"
            disabled={
              selected.length === 0 ||
              (config?.selectMax &&
                selected.length !== config?.maxSelection) ||
              isInitialAndCurrentFiltersSame
            }
            onClick={onReset}
            style={{ flex: "1" }}
          />
          <Button
            text="Apply"
            style={{ flex: "1" }}
            type="submit"
            disabled={
              selected.length === 0 ||
              (config?.selectMax &&
                selected.length !== config?.maxSelection) ||
              isInitialAndCurrentFiltersSame
            }
            onClick={onSubmit}
          />
        </Footer>
      )}
    </FilterWidgetContainer>
  );
};

export default FilterWidget;
