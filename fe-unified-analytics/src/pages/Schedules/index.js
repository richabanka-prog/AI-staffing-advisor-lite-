import React, { useState } from 'react';

import {
  SchedulesContainer,
  Header,
  TitleContainer,
  Subtitle,
  Body,
  PaginationContainer,
  LoaderContainer
} from './styles';

import Icon from '../../components/common/Icon';
import TextInput from '../../components/common/TextInput';
import Pagination from '../../components/common/Pagination';
import DataTable from '../../components/common/DataTable';
import Title from '../../components/common/Title';
import Loader from '../../components/common/Loader';

import { SUBTITLE_TEXT, TITLE_TEXT, getColumns } from './helpers';
import { useFetchSchedules } from '../../api/schedules';
import { LOOKER_USER_ID_KEY } from '../../constants/AppConstants';

const Schedules = () => {
  const [searchText, setSearchText] = useState("")
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)

  const {
    data: { data: schedules = [] } = {},
    isLoading: isSchedulesLoading
  } = useFetchSchedules({ user_id: localStorage.getItem(LOOKER_USER_ID_KEY) })

  const handleOptionSelect = () => {

  }

  const columns = [
    ...getColumns({ handleOptionSelect }).map((item) => ({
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
          <Title text={TITLE_TEXT} />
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
            <TextInput icon="search" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
            <DataTable
              data={schedules}
              columns={columns}
              searchText={searchText}
              page={page}
              headerOptionsEnabled={false}
              // className={window.innerWidth > DEVICE_SIZES_PX.MOBILE ? "JobBreakdownTable" : ""}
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
    </SchedulesContainer>
  );
}

export default Schedules;
