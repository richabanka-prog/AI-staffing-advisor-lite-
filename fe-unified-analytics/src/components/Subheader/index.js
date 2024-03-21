import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
  OptionsContainer,
  Buttons,
  ButtonContainer,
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
} from "../../constants/AppConstants";
import { useCreateFilter } from "../../api/filters";
import BottomModal from "../common/BottomModal";
import Mixpanel from "../../services/MixPanel";
import { getUserAndOtherAttributes, searchHierarchyData } from "../../utils/helpers";
import { useScheduleReport } from "../../api/schedules";

const SUBTITLE = "Track, manage and forecast your campaign performance";
const SAVE_FILTER_TITLE = "Save as new";
const UPDATE_FILTER_TITLE = "Save view";

const Subheader = ({
  name,
  selectedDate,
  hierarchyData,
  dashboards,
  viewMode,
  datePickerDisabled = false,
  onDateChange,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [isScheduleModalOpen, toggleScheduleModal] = useState(false);
  const [isSaveFiltersModalOpen, toggleSaveFiltersModal] = useState(false);
  const [saveFiltersTitle, setSaveFiltersTitle] = useState("");
  const [isSaveOptionsOpen, toggleSaveOptions] = useState(false)

  const { mutateAsync: createFilter, isLoading: isCreateFilterLoading } =
    useCreateFilter();
  const { mutateAsync: scheduleReport, isLoading: isScheduleLoading } =
    useScheduleReport();

  const handleSaveFilter = async (payload) => {
    try {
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

  const selection = searchHierarchyData(
    hierarchyData,
    Object.fromEntries([...searchParams])
  );

  const isMobile = window.innerWidth <= DEVICE_SIZES_PX.MOBILE;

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
              <Button
                text="Save filter"
                className="Subheader__button"
                onClick={() => {
                  setSaveFiltersTitle(
                    viewMode === "new" ? SAVE_FILTER_TITLE : UPDATE_FILTER_TITLE
                  );
                  toggleSaveFiltersModal(true);
                }}
              />
              {/* <Button
                icon="arrow-down-solid"
                className="Subheader__button"
                onClick={() => {
                  toggleSaveOptions(!isSaveOptionsOpen);
                }}
              /> */}
              {/* {
                isSaveOptionsOpen && (
                  <Button
                    text="Save as new"
                    className="Subheader__button"
                    onClick={() => {
                      
                    }}
                  />
                )
              } */}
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
        <DatepickerContainer>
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
              title={saveFiltersTitle}
              selection={selection}
              isLoading={isCreateFilterLoading}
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
              title={saveFiltersTitle}
              selection={selection}
              isLoading={isCreateFilterLoading}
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
              mode="schedule"
              selection={selection}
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
