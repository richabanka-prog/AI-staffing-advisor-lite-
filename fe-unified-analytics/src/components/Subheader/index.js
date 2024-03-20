import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
  OptionsContainer,
  Buttons,
  ButtonContainer,
  ButtonsDropdownContainer,
} from "./styles";

import Datepicker from "../common/Datepicker";
import Icon from "../common/Icon";
import Button from "../common/Button";
import Modal from "../common/Modal";
import ScheduleReport from "../ScheduleReport";
import SaveFilters from "../SaveFilter";
import { alert } from "../common/Toast";

import {
  DASHBOARD_MAP,
  DEVICE_SIZES_PX,
  LOOKER_FILTER_KEYS,
  LOOKER_USER_ID_KEY
} from "../../constants/AppConstants";
import { useCreateFilter, useEditFilter } from "../../api/filters";
import BottomModal from "../common/BottomModal";
import Mixpanel from "../../services/MixPanel";
import { getUserAndOtherAttributes, searchHierarchyData } from "../../utils/helpers";
import { useScheduleReport, useFetchSchedules } from "../../api/schedules";

const SUBTITLE = "Track, manage and forecast your campaign performance";
const SAVE_FILTER_TITLE = "Save as new";
const UPDATE_FILTER_TITLE = "Save view";

const SAVE_FILTER_OPTIONS = [
  { name: "Update filter", title: UPDATE_FILTER_TITLE },
  { name: "Save filter as new", title: SAVE_FILTER_TITLE }
]

const Subheader = ({
  name,
  selectedDate,
  hierarchyData,
  dashboards,
  viewMode,
  views,
  datePickerDisabled = false,
  onDateChange,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [isScheduleModalOpen, toggleScheduleModal] = useState(false);
  const [isSaveFiltersModalOpen, toggleSaveFiltersModal] = useState(false);
  const [isSaveOptionsOpen, toggleSaveOptions] = useState(false)
  const [saveFilterOption, setSaveFilterOption] = useState(SAVE_FILTER_OPTIONS[0])
  const [filterToEdit, setFilterToEdit] = useState(null)

  const {
    data: { data: schedules = [] } = {},
  } = useFetchSchedules({ user_id: localStorage.getItem(LOOKER_USER_ID_KEY) })

  const { mutateAsync: createFilter, isLoading: isCreateFilterLoading } =
    useCreateFilter();
  const { mutateAsync: updateFilter, isLoading: isUpdateFilterLoading } =
    useEditFilter();
  const { mutateAsync: scheduleReport, isLoading: isScheduleLoading } =
    useScheduleReport();

  const handleSaveFilter = async (payload) => {
    try {
      if (saveFilterOption.name === SAVE_FILTER_OPTIONS[0].name) {
        await updateFilter({
          payload: {
            ...filterToEdit,
            ...payload
          },
          filterId: filterToEdit.filterId
        });
        alert("View updated successfully");
        toggleSaveFiltersModal(false);
      } else {
        const { data } = await createFilter({
          ...payload,
          dashboardId:
            Object.fromEntries([...searchParams])[
            LOOKER_FILTER_KEYS.DASHBOARD_ID
            ] || dashboards?.[DASHBOARD_MAP.client]?.id,
        });
        alert("View created successfully");
        toggleSaveFiltersModal(false);
        setSearchParams({
          ...Object.fromEntries([...searchParams]),
          [LOOKER_FILTER_KEYS.FILTER_ID]: data?.filterId,
        });
      }
    } catch (error) {
      const { message } = error;
      console.error("Error when creating filter", message);
      alert("Error in creating view", "error");
    }
  };

  const handleSchedule = async (payload) => {
    try {
      if (!!payload) {
        let { once, ...body } = payload;
        const lookml_dashboard_id = Object.fromEntries([...searchParams])[
          LOOKER_FILTER_KEYS.DASHBOARD_ID
        ];
        body = { ...body, lookml_dashboard_id };
        await scheduleReport({ payload: body, type: once ? "once" : "" });
        alert("Report scheduled successfully");
        toggleScheduleModal(false);
      }
    } catch (e) {
      console.log("Error when scheduling", e);
      alert("Report schedule failed", "error");
    }
  };

  const checkFilterUniqueness = (name) => {
    return views?.some(item => item.name === name)
  }

  const checkScheduleUniquness = (name) => {
    return schedules?.some(item => item.name === name)
  }

  const selection = searchHierarchyData(
    hierarchyData,
    Object.fromEntries([...searchParams])
  );

  const isMobile = window.innerWidth <= DEVICE_SIZES_PX.MOBILE

  if (!name) {
    return null;
  }

  return (
    <SubheaderContainer>
      <TextContainer>
        <span>
          <strong>Welcome,</strong>&nbsp;{name}&nbsp;
          <Icon name="wave" height="24" width="24" />
        </span>
        <p>{SUBTITLE}</p>
      </TextContainer>
      <OptionsContainer>
        <Buttons>
          {!!viewMode && (
            <ButtonContainer>
              {
                viewMode === "new" && (
                  <Button
                    text={SAVE_FILTER_OPTIONS[1].name}
                    className="Subheader__button"
                    onClick={() => {
                      setSaveFilterOption(SAVE_FILTER_OPTIONS[1])
                      toggleSaveFiltersModal(true);
                    }}
                  />
                )
              }
              {
                viewMode === "update" && (
                  <>
                    <Button
                      text="Save filter"
                      className="Subheader__button"
                      onClick={() => {
                        toggleSaveOptions(!isSaveOptionsOpen);
                      }}
                    />
                    <Button
                      icon="arrow-down-solid"
                      className="Subheader__button"
                      onClick={() => {
                        toggleSaveOptions(!isSaveOptionsOpen);
                      }}
                    />
                    {
                      isSaveOptionsOpen && (
                        <ButtonsDropdownContainer>
                          {
                            SAVE_FILTER_OPTIONS.map(opt => (
                              <Button
                                text={opt.name}
                                className="Subheader__button"
                                onClick={() => {
                                  toggleSaveFiltersModal(true);
                                  if (opt?.title === SAVE_FILTER_OPTIONS[0].title) {
                                    const toEdit = views?.find(item => item.filterId === Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.FILTER_ID])
                                    setFilterToEdit(toEdit)
                                  } else {
                                    setFilterToEdit(null)
                                  }
                                  toggleSaveOptions(false)
                                }}
                              />
                            ))
                          }
                        </ButtonsDropdownContainer>
                      )
                    }
                  </>
                )
              }
            </ButtonContainer>
          )}
          {/* <Link to={`/schedules`}> */}
          <Button
            text="Schedule report"
            type="submit"
            className="Subheader__button"
            onClick={() => {
              toggleScheduleModal(true);
            }}
          />
          {/* </Link> */}
        </Buttons>
        <DatepickerContainer
          onClick={() => {
            Mixpanel.trackEvent("Date Selector Clicked", {
              ...getUserAndOtherAttributes(),
              "Screen Name": window.location.pathname.includes("reports")
                ? "Reports"
                : "Analytics",
            });
          }}
        >
          <Datepicker
            selected={selectedDate}
            disabled={datePickerDisabled}
            className="MainPage__Datepicker"
            onChange={onDateChange}
          />
        </DatepickerContainer>
      </OptionsContainer>
      {isSaveFiltersModalOpen &&
        (isMobile ? (
          <BottomModal
            isOpen
            onClose={() => toggleSaveFiltersModal(false)}
            style={{ height: "auto" }}
          >
            <SaveFilters
              title={saveFilterOption?.title}
              selection={selection}
              filter={filterToEdit}
              checkUniqueness={checkFilterUniqueness}
              isLoading={isCreateFilterLoading || isUpdateFilterLoading}
              onSubmit={handleSaveFilter}
              onClose={() => toggleSaveFiltersModal(false)}
            />
          </BottomModal>
        ) : (
          <Modal
            position="center"
            className="SaveFilterModal"
            onClose={() => toggleSaveFiltersModal(false)}
          >
            <SaveFilters
              title={saveFilterOption?.title}
              selection={selection}
              filter={filterToEdit}
              checkUniqueness={checkFilterUniqueness}
              isLoading={isCreateFilterLoading || isUpdateFilterLoading}
              onSubmit={handleSaveFilter}
              onClose={() => toggleSaveFiltersModal(false)}
            />
          </Modal>
        ))}
      {isScheduleModalOpen &&
        (isMobile ? (
          <BottomModal
            isOpen
            onClose={() => toggleScheduleModal(false)}
            style={{ height: "auto" }}
          >
            <ScheduleReport
              selection={selection}
              isLoading={isScheduleLoading}
              checkUniqueness={checkScheduleUniquness}
              onClose={() => toggleScheduleModal(false)}
              onSubmit={handleSchedule}
            />
          </BottomModal>
        ) : (
          <Modal
            position="center"
            className="SaveFilterModal"
            onClose={() => toggleScheduleModal(false)}
          >
            <ScheduleReport
              selection={selection}
              checkUniqueness={checkScheduleUniquness}
              isLoading={isScheduleLoading}
              onClose={() => toggleScheduleModal(false)}
              onSubmit={handleSchedule}
            />
          </Modal>
        ))}
    </SubheaderContainer>
  );
};

export default Subheader;
