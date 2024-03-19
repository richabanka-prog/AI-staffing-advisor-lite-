import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  SubheaderContainer,
  TextContainer,
  DatepickerContainer,
  OptionsContainer,
  Buttons,
} from "./styles";

import Datepicker from "../common/Datepicker";
import Icon from "../common/Icon";
import Button from "../common/Button";
import Modal from "../common/Modal";
import DownloadAndSchedule from "../DownloadAndSchedule";
import SaveFilters from "../SaveFilter";
import { alert } from "../common/Toast";

import {
  DASHBOARD_MAP,
  DEVICE_SIZES_PX,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
import { useScheduleReport } from "../../api/reports";
import { searchHierarchyData } from "../MainApp/helpers";
import { useCreateFilter } from "../../api/filters";
import BottomModal from "../common/BottomModal";
import Mixpanel from "../../services/MixPanel";
import { getUserAndOtherAttributes } from "../../utils/helpers";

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

  const handleDownloadAndSchedule = async (payload) => {
    try {
      if (!!payload) {
        let { isSchedule, once, ...body } = payload;
        if (isSchedule) {
          const lookml_dashboard_id = Object.fromEntries([...searchParams])[
            LOOKER_FILTER_KEYS.DASHBOARD_ID
          ];
          body = { ...body, lookml_dashboard_id };
        }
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
          )}
          <Button
            text="Schedule report"
            type="submit"
            className="Subheader__button"
            onClick={() => {
              toggleScheduleModal(true);
            }}
          />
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
            <DownloadAndSchedule
              selection={selection}
              isLoading={isScheduleLoading}
              onClose={() => toggleScheduleModal(false)}
              onSubmit={handleDownloadAndSchedule}
            />
          </BottomModal>
        ) : (
          <Modal
            position="center"
            className="SaveFilterModal"
            onClose={() => toggleScheduleModal(false)}
          >
            <DownloadAndSchedule
              mode="schedule"
              selection={selection}
              isLoading={isScheduleLoading}
              onClose={() => toggleScheduleModal(false)}
              onSubmit={handleDownloadAndSchedule}
            />
          </Modal>
        ))}
    </SubheaderContainer>
  );
};

export default Subheader;
