import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
} from "./styles";

import Datepicker from "../common/Datepicker";
import Icon from "../common/Icon"
import Button from "../common/Button"
import Modal from "../common/Modal";
import DownloadAndSchedule from "../DownloadAndSchedule";
import SaveFilters from "../SaveFilter";
import { alert } from "../common/Toast";

import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { useScheduleReport } from "../../api/reports";
import { searchHierarchyData } from "../MainApp/helpers";
import { useCreateFilter } from "../../api/filters";

const SUBTITLE = "Track, manage and forecast your campaign performance"
const SAVE_FILTER_TITLE = "Save as new"
const UPDATE_FILTER_TITLE = "Save view"

const Subheader = ({
  name,
  selectedDate,
  hierarchyData,
  dashboards,
  viewMode,
  datePickerDisabled = false,
  onDateChange,
}) => {
  let [searchParams, setSearchParams] = useSearchParams()
  const [isScheduleModalOpen, toggleScheduleModal] = useState(false)
  const [isSaveFiltersModalOpen, toggleSaveFiltersModal] = useState(false)
  const [saveFiltersTitle, setSaveFiltersTitle] = useState("")

  const { mutateAsync: createFilter } = useCreateFilter();
  const { mutateAsync: scheduleReport } = useScheduleReport();

  const handleSaveFilter = async (payload) => {
    try {
      const { data } = await createFilter({
        ...payload,
        dashboardId: Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.DASHBOARD_ID] || dashboards?.[DASHBOARD_MAP.client]?.id
      });
      alert("View created successfully")
      toggleSaveFiltersModal(false)
      setSearchParams({
        ...Object.fromEntries([...searchParams]),
        [LOOKER_FILTER_KEYS.FILTER_ID]: data?.filterId
      })
    } catch (error) {
      const { message } = error;
      console.error("Error when creating filter", message)
      alert("Error in creating view", "error")
    }
  }

  const handleDownloadAndSchedule = async (payload) => {
    try {
      if (!!payload) {
        let { isSchedule, ...body } = payload
        if (isSchedule) {
          const dashboardId = Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.DASHBOARD_ID];
          body = { ...body, dashboardId }
        }
        console.log("payload in download subheader", payload)

        await scheduleReport(body)
      }
    } catch (e) {
      console.log("Error when scheduling", e)
    }
  }

  const selection = searchHierarchyData(hierarchyData, Object.fromEntries([...searchParams]))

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
      <DatepickerContainer>
        {
          viewMode === "update" && (
            <Button
              text="Save changes"
              className="Subheader__button"
              onClick={() => {
                setSaveFiltersTitle(UPDATE_FILTER_TITLE)
                toggleSaveFiltersModal(true)
              }}
            />
          )
        }
        {
          !!viewMode && (
            <Button
              text="Save as new"
              className="Subheader__button"
              onClick={() => {
                setSaveFiltersTitle(SAVE_FILTER_TITLE)
                toggleSaveFiltersModal(true)
              }}
            />
          )
        }
        <Datepicker
          selected={selectedDate}
          disabled={datePickerDisabled}
          className="MainPage__Datepicker"
          onChange={onDateChange}
        />
        <Button
          text="Schedule report"
          type="submit"
          className="Schedule_button"
          onClick={() => {
            toggleScheduleModal(true)
          }}
        />
      </DatepickerContainer>
      {
        isSaveFiltersModalOpen && (
          <Modal position="center" className="SaveFilterModal" onClose={() => toggleSaveFiltersModal(false)}>
            <SaveFilters
              title={saveFiltersTitle}
              selection={selection}
              onSubmit={handleSaveFilter}
              onClose={() => toggleSaveFiltersModal(false)}
            />
          </Modal>
        )
      }
      {
        isScheduleModalOpen && (
          <Modal position="center" className="SaveFilterModal" onClose={() => toggleScheduleModal(false)}>
            <DownloadAndSchedule
              selection={selection}
              onClose={() => toggleScheduleModal(false)}
              onSubmit={handleDownloadAndSchedule}
            />
          </Modal>
        )
      }
    </SubheaderContainer>
  );
};

export default Subheader;
