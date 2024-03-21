import React, { useState } from 'react';

import {
  SchedulesContainer,
  Header,
  TitleContainer,
  Title,
  Subtitle,
  Body,
  PaginationContainer,
  LoaderContainer
} from './styles';

import TextInput from '../../components/common/TextInput';
import Pagination from '../../components/common/Pagination';
import DataTable from '../../components/common/DataTable';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import ScheduleReport from '../../components/ScheduleReport';

import { SUBTITLE_TEXT, TITLE_TEXT, getColumns } from './helpers';
import { useDeleteScheduleReport, useEditScheduleReport, useFetchSchedules } from '../../api/schedules';
import { DEVICE_SIZES_PX, LOOKER_USER_ID_KEY } from '../../constants/AppConstants';
import { alert } from '../../components/common/Toast';

const Schedules = ({
  hierarchyData,
  dashboards
}) => {
  const [searchText, setSearchText] = useState("")
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [isScheduleModalOpen, toggleScheduleModal] = useState(false)
  const [scheduleToEdit, setScheduleToEdit] = useState(null)

  const {
    data: { data: schedules = [] } = {},
    isLoading: isSchedulesLoading
  } = useFetchSchedules({ user_id: localStorage.getItem(LOOKER_USER_ID_KEY) })

  const { mutateAsync: editSchedule, isLoading: isEditScheduleLoading } =
    useEditScheduleReport();
  const { mutateAsync: deleteSchedule, isLoading: isDeleteScheduleLoading } =
    useDeleteScheduleReport();

  const handleOptionSelect = async (opt, payload) => {
    if (opt.title === "Edit") {
      toggleScheduleModal(true)
      setScheduleToEdit(payload)
    } else if (opt.title === "Delete") {
      try {
        await deleteSchedule(payload?.id)
        alert("Scheduled report deleted")
      } catch (e) {
        console.log("Error in deleting schedule", e)
        alert("Schedule deletion failed", "error")
      }
    }
  }

  const handleSchedule = async (payload) => {
    // try {
    //   if (!!payload) {
    //     let { isSchedule, once, ...body } = payload;
    //     if (isSchedule) {
    //       const lookml_dashboard_id = Object.fromEntries([...searchParams])[
    //         LOOKER_FILTER_KEYS.DASHBOARD_ID
    //       ];
    //       body = { ...body, lookml_dashboard_id };
    //     }
    //     await scheduleReport({ payload: body, type: once ? "once" : "" });
    //     alert("Report scheduled successfully");
    //     toggleScheduleModal(false);
    //   }
    // } catch (e) {
    //   console.log("Error when scheduling", e);
    //   alert("Report schedule failed", "error");
    // }
  }

  const columns = [
    ...getColumns({ handleOptionSelect, hierarchyData, dashboards }).map((item) => ({
      header: item.name,
      accessorFn: item.accessorFn,
      id: `${JSON.stringify(item)}`,
      backgroundColor: "#FFFFFF",
      cell: item.cellProcessor,
      sortingFn: "alphanumeric"
    })),
  ]

  return (
    <SchedulesContainer>
      <Header>
        <TitleContainer>
          <Title>{TITLE_TEXT}</Title>
          <Subtitle>{SUBTITLE_TEXT}</Subtitle>
        </TitleContainer>
        {/* <Icon name="close" onClick={onClose} alt="close" /> */}
      </Header>
      {
        isSchedulesLoading && (
          <LoaderContainer>
            <Loader size="medium" />
          </LoaderContainer>
        )
      }
      {
        !isSchedulesLoading && (
          <Body>
            <TextInput
              icon="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <DataTable
              data={schedules}
              columns={columns}
              searchText={searchText}
              page={page}
              headerOptionsEnabled={false}
              className={window.innerWidth > DEVICE_SIZES_PX.MOBILE ? "ScheduleTable" : ""}
              onPageCountChange={(count) => {
                setPageCount(count)
                setPage(1)
              }}
            />
            {
              pageCount > 0 && (
                <PaginationContainer>
                  <Pagination
                    pageCount={pageCount}
                    currentPage={page}
                    onPageChange={setPage}
                  />
                </PaginationContainer>
              )
            }
          </Body>
        )
      }
      {
        isScheduleModalOpen && (
          <Modal
            position="center"
            className="Schedule_report"
            onClose={() => toggleScheduleModal(false)}
          >
            <ScheduleReport
              schedule={scheduleToEdit}
              // selection={selection}
              // isLoading={isScheduleLoading}
              onClose={() => {
                setScheduleToEdit(null)
                toggleScheduleModal(false)
              }}
              onSubmit={handleSchedule}
            />
          </Modal>
        )
      }
    </SchedulesContainer>
  );
}

export default Schedules;
