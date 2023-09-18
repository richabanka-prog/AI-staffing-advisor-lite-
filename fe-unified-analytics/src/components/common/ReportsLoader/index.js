import React from 'react';

import {
  ReportsLoaderContainer,
  ReportsImage,
  Title,
  Text,
  DownloadReport
} from "./styles";
// import { download, loading, reportsLoad } from '../../../assets/icons';
import Icon from "../Icon"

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
          {/* <img className="loading-svg" src={loading} alt="loading" /> */}
          <Icon className="loading-svg" name="loading" />
          <span className="buttonText">Downloading</span>
        </span>
      );
    }
    return (
      <span className="buttonTextContainer">
        {/* <img src={download} alt="download" />{" "} */}
        <Icon name="download" />
        <span className="buttonText">Download now</span>
      </span>
    );
  };

  return (
    <ReportsLoaderContainer>
      {/* <ReportsImage src={reportsLoad} alt="reports" /> */}
      <Icon name="reports-loader" className="ReportsLoaderImage" />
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