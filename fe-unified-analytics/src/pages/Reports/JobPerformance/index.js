import React from 'react';

import {
  LoaderContainer,
  ReportsTableContainer,
  HeaderMask
} from './styles'

import Loader from '../../../components/common/Loader'

const JobPerformanceReport = ({
  setupDone,
  metricKeys,
}) => {
  return (
    <>
      {
        (!setupDone || metricKeys === null) && (
          <LoaderContainer>
            <Loader size='medium' />
          </LoaderContainer>
        )
      }
      {/* <ReportsTableContainer id="performance-reports-table-look" setupDone={setupDone}>
        <HeaderMask setupDone={setupDone} />
      </ReportsTableContainer> */}
    </>
  );
}

export default JobPerformanceReport;