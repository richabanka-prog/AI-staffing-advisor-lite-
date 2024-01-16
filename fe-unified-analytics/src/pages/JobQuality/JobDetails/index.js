import React from 'react';

import { JobDetailsContainer } from "./styles";
import JobRow from '../JobRow';

const JobDetails = ({
  jobs = [],
  onJobExpand
}) => {
  return (
    <JobDetailsContainer>
      {
        jobs?.map(job => (
          <JobRow
            key={JSON.stringify(job)}
            title="Job group 1"
            label={3}
            score="4/10"
            onExpand={onJobExpand}
          />
        ))
      }
    </JobDetailsContainer>
  );
}

export default JobDetails;
