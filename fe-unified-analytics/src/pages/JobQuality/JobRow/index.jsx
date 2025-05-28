import React, { useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import {
  JobRowContainer,
  RowContainer,
  LabelContainer,
  TitleText,
  TitleContainer,
  ScoreContainer,
  TableContainer,
  GetScoreButton,
  EmptyContainer,
  PaginationContainer
} from "./styles";

import Icon from '../../../components/common/Icon';
import EmptyText from '../../../components/common/EmptyText';
import Loader from '../../../components/common/Loader';
import SearchBox from "../../../components/common/SearchBox";

import { buildPayload } from './helpers';
import {
  JOBGROUP_GROUP,
  JOBS_BREAKDOWN_JOB_TITLE_KEY,
  JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY
} from '../constants';
import Tooltip from '../../../components/common/Tooltip';
import DataTable from '../../../components/common/DataTable';
import Pagination from '../../../components/common/Pagination';
import { onTrackMixPanelEvent } from '../../../helpers/eventHandler';
import Mixpanel from '../../../services/MixPanel';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../stores/global';
import { parseJobsAggregated } from '../helpers';
import { useFetchProgrammaticWidgetData } from '../../../api/programmatic';

const COLUMNS = [
  {
    label: "Job title",
    keyParser: () => JOBS_BREAKDOWN_JOB_TITLE_KEY,
    headerParser: (label) => {
      return <div className="Table__title">{label}</div>
    },
    cellParser: ({ cell }) => {
      return <div className="Table__text">{cell.getValue()}</div>
    }
  },
  {
    label: "Campaign name",
    keyParser: () => "Entity",
    headerParser: (_, type) => {
      return <div className="Table__title">{type === JOBGROUP_GROUP ? "Campaign name" : "Jobgroup name"}</div>
    },
    cellParser: ({ cell }) => {
      return <div className="Table__text">{cell.getValue()}</div>
    }
  },
  {
    label: "Quality score",
    keyParser: () => JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY,
    headerParser: (label) => {
      return <div className="Table__title">{label}</div>
    },
    cellParser: ({ cell, onGetScore }) => {
      return <div className="Table__score">
        {
          !!cell.getValue()
            ? `${parseInt(cell.getValue() * 100)}%`
            : (
              <GetScoreButton
                onClick={() => {
                  onGetScore({ ...cell.row.original });
                  Mixpanel.trackEvent("Get Score Clicked", {
                    Job:
                      cell?.row?.original?.[JOBS_BREAKDOWN_JOB_TITLE_KEY] || "",
                  });
                }}
              >
                <Icon name="getScore" alt="get score" />
                Get your score
              </GetScoreButton>
            )
        }
      </div>
    }
  },
  {
    label: "Detailed view",
    keyParser: () => JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY,
    headerParser: () => <div className="Table__title">Detailed view</div>,
    cellParser: ({ cell, onExpand }) => {
      return <div className="Table__text">
        <Tooltip text={!!cell.getValue() ? "Expand job" : "Job details unavailable"}>
          <Icon
            name="link"
            alt="link"
            disabled={!cell.getValue()}
            className={`Table__link ${!cell.getValue() ? " Table__link-disabled" : " "}`}
            onClick={() => {
              if (!!cell.getValue()) {
                onExpand({ ...cell.row.original })
              }
            }}
          />
        </Tooltip>
      </div>
    }
  },
]

const getColumns = ({ type, onExpand, onGetScore }) => {
  const columns = COLUMNS.map((item) => ({
    header: item.headerParser(item.label, type),
    accessorFn: (row) => row[item.keyParser(type)],
    backgroundColor: "#F7F8FA",
    id: `${JSON.stringify(item)}`,
    cell: (cell) => item.cellParser({ cell, onExpand, onGetScore }),
    sortingFn: "alphanumeric"
  }))
  return columns
}

const JobRow = ({
  job,
  filters,
  type,
  isExpanded,
  onRowExpand,
  onGetScore,
  onExpand
}) => {
  const { apiDashboards } = useGlobalDataStore(
    useShallow((state) => ({
      apiDashboards: state.apiDashboards,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const rowRef = useRef(null)

  const { title, label, score, entityId } = (() => {
    return parseJobsAggregated(job, type)
  })()

  const {
    data: { data: { data: jobs = [] } = {} } = {},
    isLoading: isJobsLoading,
  } = useFetchProgrammaticWidgetData(
    buildPayload({
      filters: globalFilters,
      type,
      apiDashboards,
      entityId,
      enabled: isExpanded
    }),
  );

  return (
    <JobRowContainer ref={rowRef}>
      <RowContainer onClick={onRowExpand} isOpen={isExpanded}>
        <TitleContainer>
          <TitleText isTitle={true}>{title}</TitleText>
          <LabelContainer>{label}</LabelContainer>
        </TitleContainer>
        <ScoreContainer>
          <TitleText>{score}</TitleText>
          <Icon name="arrow-left" className="JobRow__arrow" />
        </ScoreContainer>
      </RowContainer>
      <TableContainer isOpen={isExpanded}>
        {
          isJobsLoading && (
            <EmptyContainer>
              <Loader />
            </EmptyContainer>
          )
        }
        {
          (!isJobsLoading && !jobs?.length && isExpanded) && (
            <EmptyContainer>
              <EmptyText />
            </EmptyContainer>
          )
        }
        {
          (!isJobsLoading && !!jobs?.length) && (
            <>
              <SearchBox
                placeholder="Search jobs"
                value={searchQuery}
                className="Job-quality__SearchBox"
                onChange={setSearchQuery}
              />
              <DataTable
                data={jobs}
                columns={getColumns({ type, onGetScore, onExpand })}
                pinnedColumns={[]}
                className="JobRow__table"
                searchText={searchQuery}
                page={page}
                headerOptionsEnabled={false}
                onPageCountChange={(pg) => {
                  setPageCount(pg)
                  setPage(1)
                }}
                onPinnedColumnsChange={() => { }}
              />
              <PaginationContainer>
                <Pagination
                  pageCount={pageCount}
                  currentPage={page}
                  onPageChange={(p) => {
                    setPage(p)
                    if (p === 1) {
                      rowRef.current.parentNode.scrollTop = rowRef.current.offsetTop - rowRef.current.parentNode.offsetTop;
                    } else {
                      rowRef.current.parentNode.scrollTo({ top: rowRef.current.offsetTop - rowRef.current.parentNode.offsetTop, behavior: "smooth" })
                    }
                  }}
                />
              </PaginationContainer>
            </>
          )
        }
      </TableContainer>
    </JobRowContainer>
  );
}

export default JobRow;
