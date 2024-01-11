import React from 'react';

import {
  JDScoreTableContainer
} from "./styles"

import ScoreIndicatorBar from "../ScoreIndicatorBar"
import { Table } from '../../../components/common';

const COLUMNS = [
  <div className="Table__title">Name</div>,
  <div className="Table__title">Score</div>,
  <div className="Table__title">Insights</div>,
]

const PARAM_VS_SCORE = [
  { parameter: "Title", score: "high" },
  { parameter: "Location", score: "low" },
  { parameter: "Format and readibility", score: "medium" },
  { parameter: "Roles and responsibilities", score: "medium" },
  { parameter: "Qualifications", score: "high" },
  { parameter: "Company information", score: "high" },
  { parameter: "Salary", score: "medium" },
]

const getData = () => PARAM_VS_SCORE.map((item, index) => ({
  id: index,
  elements: [
    {
      id: 1,
      element: <span className="JDScore__table">{item.parameter}</span>
    },
    {
      id: 2,
      element: <ScoreIndicatorBar type={item.score} />,
    },
    {
      id: 3,
      element: <div className="JDScore__table">The job description mentions the requires skills to work in the organization</div>,
    },
  ]
}));


const JDScoreTable = () => {
  return (
    <JDScoreTableContainer>
      <Table
        className="JobRow__table"
        columns={COLUMNS}
        data={getData()}
      />
    </JDScoreTableContainer>
  );
}

export default JDScoreTable;
