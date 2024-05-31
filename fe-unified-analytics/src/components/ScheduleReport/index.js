import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';

import {
  ScheduleReportContainer,
} from "./styles"

import Button from '../common/Button';
import BottomModal from '../common/BottomModal';
import Modal from '../common/Modal';
import ScheduleReportForm from "./ScheduleReportForm"
import { alert } from "../common/Toast"

import { DEVICE_SIZES_PX, LOOKER_FILTER_KEYS, LOOKER_USER_ID_KEY } from '../../constants/AppConstants';
import { getScreenName } from '../../utils/helpers';
import { useFetchSchedules, useScheduleReport } from '../../api/schedules';
import { getItemFromLocalStorage } from '../../helpers/commonHelper';
import { useCreateReportQuery } from '../../api/reports';
import { buildPayloadForDownload } from '../../pages/Reports/apiHelpers';
import { getStateFromCronExpression } from './ScheduleReportForm/helpers';
import Mixpanel from '../../services/MixPanel';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { searchHierarchyData } from '../../utils/searchHelpers';

const ScheduleReport = ({
  type,
  mode,
  schedule,
  // hierarchyData,
  lookerFilters,
  columnSelections,
  selectedTab,
  advancedFilters,
  advancedFilterOptions,
  onClose
}) => {
  let [searchParams] = useSearchParams()

  const { hierarchy } = useGlobalDataStore(useShallow((state) => ({
    hierarchy: state.hierarchy,
  })))

  const { globalFilters, currentProduct } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
    currentProduct: state.currentProduct,
  })))

  const [isScheduleModalOpen, toggleScheduleModal] = useState(false)

  const { mutateAsync: createQuery, isLoading: isCreateQueryLoading } = useCreateReportQuery();
  const { mutateAsync: scheduleReport, isLoading: isScheduleLoading } = useScheduleReport();

  const {
    data: { data: schedules = [] } = {},
  } = useFetchSchedules({ user_id: getItemFromLocalStorage(LOOKER_USER_ID_KEY) })

  const handleScheduleForReports = async (payload) => {
    try {
      if (!!payload) {
        let { once, filters_string, ...body } = payload
        const downloadPayload = buildPayloadForDownload(lookerFilters, columnSelections, selectedTab, advancedFilterOptions)
        const queryRes = await createQuery(downloadPayload)
        if (!!queryRes?.data) {
          body = { ...body, query_id: queryRes?.data?.id }
          await scheduleReport({ payload: body, type: once ? "once" : "" })
        }
        alert("Report scheduled successfully")
        toggleScheduleModal(false)
        Mixpanel.trackEvent("Report Scheduled", {
          Frequency: getStateFromCronExpression(body.cron)?.recurrence?.name,
        });
      }
    } catch (e) {
      console.log("Error when scheduling", e)
      alert("Report schedule failed", "error")
    }
  }

  const handleScheduleForDb = async (payload) => {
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
        Mixpanel.trackEvent("Report Scheduled", {
          Frequency: getStateFromCronExpression(body.cron)?.recurrence?.name,
        });
      }
    } catch (e) {
      console.log("Error when scheduling", e);
      alert("Report schedule failed", "error");
    }
  };

  const handleSchedule = (payload) => {
    if (type === "dashboard") {
      handleScheduleForDb(payload)
    } else if (type === "reports") {
      handleScheduleForReports(payload)
    }
  }

  const handleClose = () => {
    toggleScheduleModal(false)
    onClose()
  }

  const checkScheduleUniqueness = (name) => {
    return schedules?.some(item => item.name === name)
  }

  const selection = searchHierarchyData(hierarchy, globalFilters, currentProduct)

  const isMobile = window.innerWidth <= DEVICE_SIZES_PX.MOBILE

  useEffect(() => {
    toggleScheduleModal(mode === "edit")
  }, [mode])

  if (mode === "edit") {
    return <ScheduleReportContainer>
      {
        isScheduleModalOpen && (
          isMobile ? <BottomModal isOpen onClose={handleClose} style={{ height: "auto" }}>
            <ScheduleReportForm
              type={type}
              selection={selection}
              schedule={schedule}
              checkUniqueness={checkScheduleUniqueness}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              isLoading={isScheduleLoading || isCreateQueryLoading}
              onClose={handleClose}
              onSubmit={handleSchedule}
            />
          </BottomModal> :
            <Modal position="center" className="SaveFilterModal" onClose={handleClose}>
              <ScheduleReportForm
                type={type}
                selection={selection}
                schedule={schedule}
                checkUniqueness={checkScheduleUniqueness}
                advancedFilters={advancedFilters}
                advancedFilterOptions={advancedFilterOptions}
                isLoading={isScheduleLoading || isCreateQueryLoading}
                onClose={handleClose}
                onSubmit={handleSchedule}
              />
            </Modal>
        )
      }
    </ScheduleReportContainer>
  }

  return (
    <ScheduleReportContainer>
      <Button
        text="Schedule report"
        type="submit"
        className="Schedule__button"
        onClick={() => {
          toggleScheduleModal(true);
          Mixpanel.trackEvent("Schedule Report Option Clicked", {
            "Screen name": getScreenName()
          });
        }}
      />
      {
        isScheduleModalOpen && (
          isMobile ? <BottomModal isOpen onClose={() => toggleScheduleModal(false)} style={{ height: "auto" }}>
            <ScheduleReportForm
              type={type}
              selection={selection}
              checkUniqueness={checkScheduleUniqueness}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              isLoading={isScheduleLoading || isCreateQueryLoading}
              onClose={() => {
                toggleScheduleModal(false)
              }}
              onSubmit={handleSchedule}
            />
          </BottomModal> :
            <Modal position="center" className="SaveFilterModal" onClose={() => toggleScheduleModal(false)}>
              <ScheduleReportForm
                type={type}
                selection={selection}
                checkUniqueness={checkScheduleUniqueness}
                advancedFilters={advancedFilters}
                advancedFilterOptions={advancedFilterOptions}
                isLoading={isScheduleLoading || isCreateQueryLoading}
                onClose={() => {
                  toggleScheduleModal(false)
                }}
                onSubmit={handleSchedule}
              />
            </Modal>
        )
      }
    </ScheduleReportContainer>
  );
}

export default ScheduleReport;
