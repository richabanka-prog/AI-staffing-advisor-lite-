import React, { useEffect, useState } from "react";

import {
  ReportDownloadFormContainer,
  Header,
  Body,
  Footer,
  Label,
  InputContainer,
  Selections,
} from "./styles";

import Icon from "../../../components/common/Icon";
import Button from "../../../components/common/Button";
import Dropdown from "../../../components/common/Dropdown";

export const REPORT_FORMAT_OPTIONS = [
  {
    name: "CSV",
    value: "csv",
  },
  {
    name: "XLS",
    value: "xlsx",
  },
];

const ReportDownloadForm = ({
  options = REPORT_FORMAT_OPTIONS,
  showLoadingIcon = false,
  isLoading = false,
  onClose,
  onSubmit,
}) => {
  const [formState, setFormState] = useState({
    format: REPORT_FORMAT_OPTIONS[0],
  });

  const handleSubmit = () => {
    onSubmit(formState.format.value);
  };

  useEffect(() => {
    setFormState((form) => ({
      ...form,
      format: options[0],
    }));
  }, [options]);

  return (
    <ReportDownloadFormContainer>
      <Header>
        <span>Download report</span>
        <Icon name="close" width="14" height="14" style={{ cursor: "pointer" }} onClick={onClose} />
      </Header>
      <Body>
        <Selections>
          <InputContainer>
            <Label>Format</Label>
            <Dropdown
              options={options.map((item) => ({ ...item, id: JSON.stringify(item) }))}
              selected={formState.format}
              valueKey="name"
              className="DownloadSchedule__dropdown"
              onChange={(opt) => {
                setFormState((form) => ({
                  ...form,
                  format: opt,
                }));
              }}
              customOptionsContainerStyle={{ width: "100%" }}
              dropdownButtonStyle={{ width: "100%", justifyContent: "space-between" }}
            />
          </InputContainer>
        </Selections>
      </Body>
      <Footer>
        <Button text="Cancel" onClick={onClose} />
        <Button
          text="Download"
          icon={showLoadingIcon ? (isLoading ? "loading" : "") : ""}
          type="submit"
          className={isLoading ? "loading-svg" : ""}
          onClick={handleSubmit}
          disabled={isLoading}
        />
      </Footer>
    </ReportDownloadFormContainer>
  );
};

export default ReportDownloadForm;
