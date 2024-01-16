import React, { useState } from 'react';

import {
  JobRowContainer,
  RowContainer,
  LabelContainer,
  TitleText,
  TitleContainer,
  ScoreContainer,
  TableContainer,
  GetScoreButton
} from "./styles";
import GetScore from "../../../assets/icons/getScore.svg"

import Icon from '../../../components/common/Icon';
import Table from '../../../components/common/Table';

const COLUMNS = [
  <div className="Table__title">Job title</div>,
  <div className="Table__title">Campaign name</div>,
  <div className="Table__title">Quality score</div>,
  <div className="Table__title"></div>
]

const getData = (onExpand) => Array.from({ length: 4 }).map((_, index) => ({
  id: index,
  elements: [
    {
      id: 1,
      element: "Software engineering" + index,
    },
    {
      id: 2,
      element: <div className="Table__text">Geico</div>,
    },
    {
      id: 3,
      element: index === 0 ? <div className="Table__score">3/10</div> : <div className="Table__score">
        <GetScoreButton>
          <img src={GetScore} />
          Get your score
        </GetScoreButton>
      </div>,
    },
    {
      id: 4,
      element: <div className="Table__text">
        <Icon
          name="link"
          alt="link"
          className="Table__link"
          onClick={() => { onExpand() }}
        />
      </div>
    },

  ]
}));

const JobRow = ({
  title,
  label,
  score,
  onExpand
}) => {
  const [isJobsOpen, toggleJobs] = useState(false)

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
        <Table
          className="JobRow__table"
          columns={COLUMNS}
          data={getData(onExpand)}
        />
      </TableContainer>
    </JobRowContainer>
  );
}

export default JobRow;
