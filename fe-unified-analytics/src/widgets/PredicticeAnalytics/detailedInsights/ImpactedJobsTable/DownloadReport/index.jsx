import React, { useMemo, useState } from "react";
import Button from "../../../../../components/common/Button";
import FilterLabel from "../../../../../components/common/FilterLabel";
import Icon from "../../../../../components/common/Icon";
import TextInput from "../../../../../components/common/TextInput";
import { STRING_SEPARATOR } from "../../../../../constants/AppConstants";
import {
  Body,
  DownloadReportContainer,
  FiltersContainer,
  Footer,
  FormSection,
  Header,
  InputContainer,
  RadioGroup,
  RadioInput,
  RadioLabel,
  RadioOption,
  SectionTitle,
  TextBox
} from "./styles";
import { handleDownload } from "./helpers";

const ADDITIONAL_FILTERS = [
  { globalKey: "useOldNewTable", localKey: "useOldNewTable" }
]

const getFileName = () => {
  const month = new Date().toLocaleDateString("en-US", { month: "short" });
  const day = new Date().toLocaleDateString("en-US", { day: "numeric" });
  const year = new Date().toLocaleDateString("en-US", { year: "numeric" });
  const date = `${month}-${day}-${year}`;
  const fileName = `Orders-${date}`;
  return fileName;
}

const DownloadReport = ({ onClose, widgetId, filters, insight, type }) => {
  const [formData, setFormData] = useState({
    fileFormat: "csv",
    fileName: getFileName(),
  });
  const [isDownloading, setIsDownloading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <DownloadReportContainer>
      <Header>
        <span>Download orders report</span>
        <Icon
          name="close"
          width="14"
          height="14"
          style={{ cursor: "pointer" }}
          onClick={onClose}
        />
      </Header>
      <Body>
        <FormSection>
          <SectionTitle>Label</SectionTitle>
          <TextInput value={formData.fileName} disabled={true} onChange={(e) => handleInputChange("fileName", e.target.value)} />
        </FormSection>

        <FormSection style={{ gap: "0.75rem" }}>
          <SectionTitle>Choose format</SectionTitle>
          <RadioGroup>
            <RadioOption>
              <RadioInput
                type="radio"
                name="fileFormat"
                value="csv"
                checked={formData.fileFormat === "csv"}
                onChange={(e) =>
                  handleInputChange("fileFormat", e.target.value)
                }
              />
              <RadioLabel>CSV</RadioLabel>
            </RadioOption>
            <RadioOption>
              <RadioInput
                type="radio"
                name="fileFormat"
                value="xlsx"
                checked={formData.fileFormat === "xlsx"}
                onChange={(e) =>
                  handleInputChange("fileFormat", e.target.value)
                }
              />
              <RadioLabel>Excel</RadioLabel>
            </RadioOption>
          </RadioGroup>
        </FormSection>

      </Body>
      <Footer>
        <Button
          text="Cancel"
          onClick={onClose}
          style={{
            padding: "0.5rem 1rem"
          }}
        />
        <Button
          text={`${isDownloading ? "Downloading" : "Download"}`}
          icon={isDownloading ? "loading" : ""}
          type="submit"
          className={`Report__button ${isDownloading ? "loading-svg" : ""}`}
          onClick={() => handleDownload({
            formData,
            onClose,
            setIsDownloading,
            widgetId,
            filters,
            insight,
            type
          })}
          disabled={isDownloading}
        />
      </Footer>
    </DownloadReportContainer>
  );
};

export default DownloadReport;
