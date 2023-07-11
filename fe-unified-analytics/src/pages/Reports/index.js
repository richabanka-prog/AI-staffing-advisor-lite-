import React, { useState } from 'react';

import {
  ReportsContainer,
  FilterContainer,
  LeftFilters,
  RightFilters,
  MoreFilter,
  Button,
  Content
} from './styles'

import filter from '../../assets/icons/filter.svg'
import column from '../../assets/icons/column.svg'

import Tab from '../../components/common/Tab'
import Datepicker from "../../components/common/Datepicker";
import Modal from '../../components/common/Modal';
import ColumnSelection from '../../components/ColumnSelection';
import SearchFilter from '../../components/common/SearchFilter';
import FilterLabel from '../../components/common/FilterLabel';
import AutocompleteSearch from '../../components/common/AutocompleteSearch';
import MultiSelectDropdown from '../../components/common/MultiSelectDropdown';
import SearchBox from '../../components/common/SearchBox';
import ReportsTable from '../../components/ReportsTable';

const FILTER_OPTIONS = [
  { id: 1, name: "Campaign name" },
  { id: 2, name: "Job group name" },
  { id: 3, name: "Publisher name" },
  { id: 4, name: "Publisher type" },
]

const SELECTED_FILTERS = [
  { label: "Campaign name is", text: "Campaign 1" },
  { label: "Job group name is", text: "Job group 1" },
  { label: "Publisher name is", text: "Publisher 1" }
]

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" },
  { title: "contains" },
  { title: "doesn't contain" },
  { title: "starts with" },
  { title: "ends with" },
]

const DATA = [
  {
    id: 1,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 1" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 2,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 2" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 3,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 3" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 4,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 4" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 5,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 5" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 6,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 6" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 7,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 7" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 8,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 1" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
  {
    id: 9,
    Client: { value: "Client 1" },
    Campaign: { value: "Campaign 1" },
    Date: { value: "1 July - 6 July 2023" },
    Clicks: { value: 678 },
    Applies: { value: 871839 },
    CPC: { value: 76 },
    CPA: { value: 87 },
    Hires: { value: 1223 },
  },
]

const Reports = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [isColumnSelectionOpen, toggleColumnSelection] = useState(false)
  const [isFilterSelectionOpen, toggleFilterSelection] = useState(false)
  const [isExtendedFiltersOpen, toggleExtendedFilters] = useState(false)
  const [selectedDimensions, setSelectedDimensions] = useState(["Client", "Campaign", "Date"])
  const [selectedMetrics, setSelectedMetrics] = useState(["Clicks", "CPC", "Applies", "CPA", "Hires"])

  const onDateChange = (date) => {
    console.log({ date })
    setSelectedDate(date)
  }

  return (
    <ReportsContainer>
      <Tab options={["Job performance analysis", "Performance"]} />
      <Content>
        <FilterContainer>
          <LeftFilters>
            <img src={filter} alt="filter" />
            {
              SELECTED_FILTERS.map(item => (
                <FilterLabel key={item.label} label={item.label} text={item.text} onClick={() => {
                  toggleExtendedFilters(!isExtendedFiltersOpen)
                }} />
              ))
            }
            <MoreFilter onClick={() => {
              toggleFilterSelection(!isFilterSelectionOpen)
            }}>+ More filters</MoreFilter>
          </LeftFilters>
          <RightFilters>
            <Datepicker selected={selectedDate} onChange={onDateChange} />
            <Button onClick={() => {
              toggleColumnSelection(!isColumnSelectionOpen)
            }}>
              <img src={column} alt="column" />
              Select columns
            </Button>
          </RightFilters>
        </FilterContainer>
        <div>
          <SearchBox placeholder="Search" onChange={() => { }} />
          <ReportsTable data={DATA} dimensions={selectedDimensions} metrics={selectedMetrics} />
        </div>
      </Content>
      {
        isColumnSelectionOpen && (
          <Modal position="center" className="ColumnSelectionModal">
            <ColumnSelection onClose={() => {
              toggleColumnSelection(false)
            }} />
          </Modal>
        )
      }
      {
        isFilterSelectionOpen && (
          <SearchFilter
            options={FILTER_OPTIONS}
            idKey="id"
            valueKey="name"
            className="SearchFilter"
            placeholder="Search filter"
          />
        )
      }
      {
        // isExtendedFiltersOpen && (
        // <AutocompleteSearch
        //   title="Campaign name"
        //   filters={EXTENDED_FILTERS}
        //   className="ExtendedFilter"
        //   onClose={() => {
        //     toggleExtendedFilters(false)
        //   }}
        //   onSubmit={() => {
        //     toggleExtendedFilters(false)
        //   }}
        // />
        <MultiSelectDropdown
          title="Publisher type"
          options={[{ id: "1", value: "All" }, { id: "2", value: "Pub 1" }, { id: "3", value: "Pub 2" }]}
          selected={"2,1"}
          // onChange={handleAgencyFilterChange}
          // dropdownSubtextVisible={isInstanceDropdownSubtextVisible()}
          // displayFormatter={getInstanceDropdownDisplayLabel}
          placeholder="Search publishers"
        // isLastChangedFilter={lastChangedFilter === DROPDOWN_ENTITY.AGENCY}
        />
        // )
      }
    </ReportsContainer>
  );
}

export default Reports;
