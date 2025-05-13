import React, { useState } from "react";
import {
  ReportsFilterDropdownContainer,
  ReportsFilterDropdownContent,
  ReportsSectionContainer,
  ReportsSectionContent,
  ReportsSectionHeader,
  ReportsSectionHeaderTitle,
  ReportsSectionItem,
  ReportsTab,
  ReportsTabsContainer,
  StraightLineDivider,
} from "./styles";
import SearchBox from "../common/SearchBox";
import { ReportsTabs } from "./helpers";

const ReportsFilterDropdown = ({ tabs }) => {
  const [filteredReports, setFilteredReports] = useState(tabs);
  const [searchText, setSearchText] = useState("");

  

  return (
    <ReportsFilterDropdownContainer>
      <SearchBox
        placeholder="Search report name"
        clearIcon={false}
        onChange={setSearchText}
        searchBoxContainerStyle={{
          border: "none",
          borderBottom: "1px solid #E2E8F0",
          borderRadius: "8px 8px 0 0",
        }}
      />
      <ReportsTabsContainer>
        {filteredReports.map((tab) => (
          <ReportsTab key={tab.id}>{tab.name}</ReportsTab>
        ))}
      </ReportsTabsContainer>
      <ReportsFilterDropdownContent>
        {filteredReports.map((tab) => {
          if (tab?.reports?.length > 0 && tab.id !== 1) {
            return (
              <ReportsSectionContainer key={tab.id}>
                <ReportsSectionHeader>
                  <ReportsSectionHeaderTitle>{tab.name}</ReportsSectionHeaderTitle>
                  <StraightLineDivider />
                </ReportsSectionHeader>
                <ReportsSectionContent>
                  {tab?.reports?.length > 0 &&
                    tab.reports.map((report) => (
                      <ReportsSectionItem key={report.id}>
                        {report.name}
                      </ReportsSectionItem>
                    ))}
                </ReportsSectionContent>
              </ReportsSectionContainer>
            );
          }
        })}
      </ReportsFilterDropdownContent>
    </ReportsFilterDropdownContainer>
  );
};

export default ReportsFilterDropdown;
