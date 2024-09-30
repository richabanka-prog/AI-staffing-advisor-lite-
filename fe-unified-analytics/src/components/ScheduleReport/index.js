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
import { useCreateLookerQueryMap, useEditScheduleReport, useFetchSchedules, useScheduleReport } from '../../api/schedules';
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
  filters,
  columnSelections,
  selectedTab,
  advancedFilters,
  advancedFilterOptions,
  onClose
}) => {
  let [searchParams] = useSearchParams()

  const { hierarchy, models } = useGlobalDataStore(useShallow((state) => ({
    hierarchy: state.hierarchy,
    models: state.models,
  })))

  const { globalFilters, currentProduct } = useGlobalFiltersStore(useShallow((state) => ({
    globalFilters: state.globalFilters,
    currentProduct: state.currentProduct,
  })))

  const [isScheduleModalOpen, toggleScheduleModal] = useState(false)

  const { mutateAsync: createQuery, isLoading: isCreateQueryLoading } = useCreateReportQuery();
  const { mutateAsync: scheduleReport, isLoading: isScheduleLoading } = useScheduleReport();
  const { mutateAsync: editSchedule, isLoading: isEditScheduleLoading } = useEditScheduleReport()
  const { mutateAsync: createLookerQueryMap, isLoading: isLookerQueryMapLoading } = useCreateLookerQueryMap()

  const {
    data: { data: schedules = [] } = {},
  } = useFetchSchedules({ user_id: getItemFromLocalStorage(LOOKER_USER_ID_KEY) })

  const handleScheduleCreateForReports = async (payload) => {
    try {
      if (!!payload) {
        let { once, filters_string, ...body } = payload
        const downloadPayload = buildPayloadForDownload(filters, columnSelections, selectedTab, advancedFilterOptions, models)
        const queryRes = await createQuery(downloadPayload)
        if (!!queryRes?.data) {
          const { id: queryId, slug: querySlug } = queryRes.data
          await createLookerQueryMap({
            queryId, querySlug
          })
          body = { ...body, query_id: queryId }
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

  const handleScheduleCreateForDb = async (payload) => {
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

  const handleScheduleUpdate = async (payload) => {
    try {
      if (!!payload) {
        let { once, ...body } = payload;
        await editSchedule({ payload: body, scheduleId: schedule.id });
        alert("Schedule updated successfully");
        toggleScheduleModal(false);
        onClose()
      }
    } catch (e) {
      console.log("Error when scheduling", e);
      alert("Schedule update failed", "error");
    }
  }

  const handleScheduleSubmit = (payload) => {
    if (!!schedule && mode === "edit") {
      handleScheduleUpdate(payload)
      return
    }
    if (type === "dashboard") {
      handleScheduleCreateForDb(payload)
    } else if (type === "reports") {
      handleScheduleCreateForReports(payload)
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
              schedule={schedule}
              checkUniqueness={checkScheduleUniqueness}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              isLoading={isScheduleLoading || isCreateQueryLoading || isEditScheduleLoading || isLookerQueryMapLoading}
              onClose={handleClose}
              onSubmit={handleScheduleSubmit}
            />
          </BottomModal> :
            <Modal position="center" className="SaveFilterModal" onClose={handleClose}>
              <ScheduleReportForm
                type={type}
                schedule={schedule}
                checkUniqueness={checkScheduleUniqueness}
                advancedFilters={advancedFilters}
                advancedFilterOptions={advancedFilterOptions}
                isLoading={isScheduleLoading || isCreateQueryLoading || isEditScheduleLoading || isLookerQueryMapLoading}
                onClose={handleClose}
                onSubmit={handleScheduleSubmit}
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
              onSubmit={handleScheduleSubmit}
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
                onSubmit={handleScheduleSubmit}
              />
            </Modal>
        )
      }
    </ScheduleReportContainer>
  );
}

export default ScheduleReport;
