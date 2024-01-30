import React, { useState } from 'react';

import {
  JobRowContainer,
  RowContainer,
  LabelContainer,
  TitleText,
  TitleContainer,
  ScoreContainer,
  TableContainer,
  GetScoreButton,
  EmptyContainer
} from "./styles";
import GetScore from "../../../assets/icons/getScore.svg"

import Icon from '../../../components/common/Icon';
import EmptyText from '../../../components/common/EmptyText';
import Table from '../../../components/common/Table';
import Loader from '../../../components/common/Loader';

import { useFetchJobs } from '../../../api/jobs';
import { buildPayload, parseFilters } from './helpers';
import {
  BREAKDOWN_TYPE,
  JOBGROUP_GROUP,
  JOBS_API_CONFIG,
  JOBS_BREAKDOWN_CAMPAIGN_FIELD,
  JOBS_BREAKDOWN_JOB_GROUP_FIELD,
  JOBS_BREAKDOWN_JOB_TITLE_KEY,
  JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY
} from '../constants';
import Tooltip from '../../../components/common/Tooltip';

const getColumns = (type) => {
  return [
    <div className="Table__title">Job title</div>,
    <div className="Table__title">{type === JOBGROUP_GROUP ? "Campaign name" : "Jobgroup name"}</div>,
    <div className="Table__title">Quality score</div>,
    <div className="Table__title"></div>
  ]
}

const getData = (jobs, onGetScore, onExpand) => jobs?.map((job) => ({
  id: JSON.stringify(job),
  elements: [
    {
      id: 1,
      element: job[JOBS_BREAKDOWN_JOB_TITLE_KEY]
    },
    {
      id: 2,
      element: <div className="Table__text">{job?.[JOBS_BREAKDOWN_CAMPAIGN_FIELD] || job?.[JOBS_BREAKDOWN_JOB_GROUP_FIELD]}</div>,
    },
    {
      id: 3,
      element: <div className="Table__score">
        {
          job?.[JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY]
            ? `${parseInt(job?.[JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY] * 100)}%`
            : (
              <GetScoreButton onClick={() => onGetScore(job)}>
                <img src={GetScore} alt="get score" />
                Get your score
              </GetScoreButton>
            )
        }
      </div>,
    },
    {
      id: 4,
      element: <div className="Table__text">
        <Tooltip text={!!job?.[JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY] ? "Expand job" : "Job details unavailable"}>
          <Icon
            name="link"
            alt="link"
            disabled={!job?.[JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY]}
            className={`Table__link ${!job?.[JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY] ? " Table__link-disabled" : " "}`}
            onClick={() => {
              if (!!job?.[JOBS_BREAKDOWN_ORIGINAL_SCORE_KEY]) {
                onExpand(job)
              }
            }}
          />
        </Tooltip>
      </div>
    },

  ]
})) || []

const JobRow = ({
  job,
  filters,
  type,
  onGetScore,
  onExpand
}) => {
  const [isJobsOpen, toggleJobs] = useState(false)

  const { title, label, score } = (() => {
    const config = JOBS_API_CONFIG.AGGREGATED[type]

    return config.dataParser(job, type)
  })()

  const {
    data: { data: jobs = [] } = {},
    isLoading: isJobsLoading,
  } = useFetchJobs(
    buildPayload(
      filters,
      job,
      JOBS_API_CONFIG[BREAKDOWN_TYPE][type]
    ),
    parseFilters(
      { filters, isJobsOpen },
      {
        ...JOBS_API_CONFIG[BREAKDOWN_TYPE][type].FIELDS,
        ...JOBS_API_CONFIG[BREAKDOWN_TYPE][type].getAdditionalFilters(job)
      }
    )
  );

  return (
    <JobRowContainer>
      <RowContainer onClick={() => toggleJobs(!isJobsOpen)} isOpen={isJobsOpen}>
        <TitleContainer>
          <TitleText>{title}</TitleText>
          <LabelContainer>{label}</LabelContainer>
        </TitleContainer>
        <ScoreContainer>
          <TitleText>{score}</TitleText>
          <Icon name="arrow-left" className="JobRow__arrow" />
        </ScoreContainer>
      </RowContainer>
      <TableContainer isOpen={isJobsOpen}>
        {
          isJobsLoading && (
            <EmptyContainer>
              <Loader />
            </EmptyContainer>
          )
        }
        {
          (!isJobsLoading && !jobs?.length && isJobsOpen) && (
            <EmptyContainer>
              <EmptyText />
            </EmptyContainer>
          )
        }
        {
          (!isJobsLoading && !!jobs?.length) && (
            <Table
              className="JobRow__table"
              columns={getColumns(type)}
              data={getData(jobs, onGetScore, onExpand)}
            />
          )
        }
      </TableContainer>
    </JobRowContainer>
  );
}

export default JobRow;
