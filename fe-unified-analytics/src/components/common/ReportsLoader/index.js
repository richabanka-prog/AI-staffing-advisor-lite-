import React from 'react';

import {
  ReportsLoaderContainer,
  ReportsImage,
  Title,
  Text,
  DownloadReport
} from "./styles";
import { download, loading, reportsLoad } from '../../../assets/icons';

const TITLE_TEXT = "Preparing your report preview..."
const DETAILED_TEXT = "Retrieving the report data may require a moment. Meanwhile, you can initiate the report download by clicking the button below."

const ReportsLoader = ({
  isLoading,
  isDownloading,
  onDownload
}) => {

  const getDownloadButtonText = () => {
    if (isDownloading) {
      return (
        <span className="buttonTextContainer">
          <img className="loading-svg" src={loading} alt="loading" />
          <span className="buttonText">Downloading</span>
        </span>
      );
    }
    return (
      <span className="buttonTextContainer">
        <img src={download} alt="download" />{" "}
        <span className="buttonText">Download now</span>
      </span>
    );
  };

  return (
    <ReportsLoaderContainer>
      <ReportsImage src={reportsLoad} alt="reports" />
      <Title>{TITLE_TEXT}</Title>
      <Text>{DETAILED_TEXT}</Text>
      <DownloadReport
        onClick={onDownload}
        disabled={isDownloading}
      >
        {getDownloadButtonText()}
      </DownloadReport>
    </ReportsLoaderContainer>
  );
}

export default ReportsLoader;