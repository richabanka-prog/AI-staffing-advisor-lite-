import React, { useState } from 'react';

import {
  JobDetailsContainer,
  EmptyContainer
} from "./styles";

import JobRow from '../JobRow';
import EmptyText from '../../../components/common/EmptyText';
import Loader from '../../../components/common/Loader';

import { GLOBAL_FILTER_KEYS } from '../../../constants/AppConstants';

const JobDetails = ({
  widgets,
  jobs = [],
  filters,
  type,
  isLoading,
  onGetScore,
  onJobExpand
}) => {
  const [expandedRow, setExpandedRow] = useState(0)

  return (
    <JobDetailsContainer>
      {
        isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )
      }
      {
        !jobs?.length && !isLoading && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        (!!jobs?.length && !isLoading) && jobs?.map((job, index) => (
          <JobRow
            key={JSON.stringify(job)}
            widgets={widgets}
            job={job}
            filters={filters}
            type={type}
            isExpanded={index === (expandedRow - 1)}
            onRowExpand={() => {
              if (expandedRow === (index + 1)) {
                setExpandedRow(0)
              } else {
                setExpandedRow(index + 1)
              }
            }}
            onGetScore={onGetScore}
            onExpand={onJobExpand}
          />
        ))
      }
    </JobDetailsContainer>
  );
}

export default JobDetails;
