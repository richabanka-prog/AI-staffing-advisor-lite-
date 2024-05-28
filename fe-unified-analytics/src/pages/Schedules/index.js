import React, { useState, useMemo, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';

import {
  SchedulesContainer,
  Header,
  TitleContainer,
  Title,
  Body,
  PaginationContainer,
  LoaderContainer,
  FilterContainer
} from './styles';

import Pagination from '../../components/common/Pagination';
import DataTable from '../../components/common/DataTable';
import Loader from '../../components/common/Loader';
import ScheduleReport from '../../components/ScheduleReport';
import { alert } from '../../components/common/Toast';
import SearchBox from '../../components/common/SearchBox';
import TabFilter from '../../components/common/TabFilter';

import { ALL_PRODUCTS, TITLE_TEXT, getColumns } from './helpers';
import { useDeleteScheduleReport, useEditScheduleReport, useFetchSchedules } from '../../api/schedules';
import { LOOKER_USER_ID_KEY } from '../../constants/AppConstants';
import { getItemFromLocalStorage } from '../../helpers/commonHelper';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';

const Schedules = () => {
  const {
    hierarchy,
    dashboards,
    products
  } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
    hierarchy: state.hierarchy,
    products: state.products,
  })))

  const { currentProduct } = useGlobalFiltersStore(useShallow((state) => ({
    currentProduct: state.currentProduct,
  })))

  const [searchText, setSearchText] = useState("")
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [isEditing, toggleScheduleEditing] = useState(false)
  const [scheduleToEdit, setScheduleToEdit] = useState(null)
  const [scheduleToDelete, setScheduleToDelete] = useState(null)
  const [productFilter, setProductFilter] = useState()

  const {
    data: { data: schedules = [] } = {},
    isLoading: isSchedulesLoading
  } = useFetchSchedules({ user_id: getItemFromLocalStorage(LOOKER_USER_ID_KEY) })

  const { mutateAsync: editSchedule, isLoading: isEditScheduleLoading } =
    useEditScheduleReport();
  const { mutateAsync: deleteSchedule, isLoading: isDeleteScheduleLoading } =
    useDeleteScheduleReport();

  const filteredSchedules = useMemo(() => {
    if (!searchText) return schedules
    return schedules.filter(schedule => schedule.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()))
  }, [schedules, searchText])

  const handleOptionSelect = async (opt, payload) => {
    if (opt.title === "Edit") {
      toggleScheduleEditing(true)
      setScheduleToEdit(payload)
    } else if (opt.title === "Delete") {
      try {
        setScheduleToDelete(payload)
        await deleteSchedule(payload?.id)
        alert("Scheduled report deleted")
      } catch (e) {
        console.log("Error in deleting schedule", e)
        alert("Schedule deletion failed", "error")
      }
    }
  }

  const productFilters = useMemo(() => {
    if (!products) return []
    return [
      ALL_PRODUCTS,
      ...products?.map(product => ({
        key: product.id,
        display: product.display
      }))] || []
  }, [products])

  const handleSchedule = async (payload) => {
    try {
      if (!!payload) {
        let { once, ...body } = payload;
        await editSchedule({ payload: body, scheduleId: scheduleToEdit.id });
        alert("Schedule updated successfully");
        toggleScheduleEditing(false);
      }
    } catch (e) {
      console.log("Error when scheduling", e);
      alert("Schedule update failed", "error");
    }
  }

  const columns = [
    ...getColumns({ handleOptionSelect, hierarchyData: hierarchy, dashboards, isDeleting: isDeleteScheduleLoading, scheduleToDelete, currentProduct }).map((item) => ({
      header: item.name,
      accessorFn: item.accessorFn,
      id: `${JSON.stringify(item)}`,
      backgroundColor: "#FFFFFF",
      cell: item.cellProcessor,
      sortingFn: "alphanumeric"
    })),
  ]

  const checkScheduleUniqueness = (name) => {
    return schedules?.some(item => item.name === name)
  }

  useEffect(() => {
    setProductFilter(pf => pf || ALL_PRODUCTS)
  }, [productFilters])

  return (
    <SchedulesContainer>
      <Header>
        <TitleContainer>
          <Title>{TITLE_TEXT}</Title>
        </TitleContainer>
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
            <FilterContainer>
              <SearchBox
                placeholder="Search scheduled reports"
                value={searchText}
                onChange={setSearchText}
              />
              <TabFilter
                options={productFilters}
                selected={productFilter}
              />
            </FilterContainer>
            <DataTable
              data={filteredSchedules}
              columns={columns}
              page={page}
              headerOptionsEnabled={false}
              className="ScheduleTable"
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
        isEditing && (
          <ScheduleReport
            mode="edit"
            schedule={scheduleToEdit}
            checkUniqueness={checkScheduleUniqueness}
            type={!!scheduleToEdit?.lookml_dashboard_id ? "dashboard" : "reports"}
            hierarchyData={hierarchy}
            isLoading={isEditScheduleLoading}
            onClose={() => {
              setScheduleToEdit(null)
              toggleScheduleEditing(false)
            }}
            onSubmit={handleSchedule}
          />
        )
      }
    </SchedulesContainer>
  );
}

export default Schedules;
