import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';

import {
  ButtonContainer,
  SaveFiltersContainer,
  Button
} from './styles';

import Icon from '../common/Icon';
import BottomModal from '../common/BottomModal';
import SaveFiltersForm from "./SaveFilterForm"
import Modal from '../common/Modal';
import { alert } from "../common/Toast"
import Dropdown from '../common/Dropdown';

import { DASHBOARD_MAP, DEVICE_SIZES_PX, LOOKER_FILTER_KEYS } from '../../constants/AppConstants';
import { getScreenName } from '../../utils/helpers';
import { useCreateFilter, useEditFilter } from '../../api/filters';
import Mixpanel from '../../services/MixPanel';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { searchHierarchyData } from '../../utils/searchHelpers';
import { parseColumnsForFields, parseColumnsForFilters, parseColumnsForTable } from '../../pages/Reports/apiHelpers';
import { REPORTS_CONFIG_MAP } from '../../constants/ReportsConstants';

const SAVE_FILTER_TITLE = "Sav view as new"
const UPDATE_FILTER_TITLE = "Save changes to existing view"

const SAVE_FILTER_OPTIONS = [
  { name: "Update filter", title: UPDATE_FILTER_TITLE },
  { name: "Save filter as new", title: SAVE_FILTER_TITLE }
]

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  top: "100%",
  border: "1px solid #E2E8F0",
  borderRadius: "0.5rem",
  boxShadow: "0px 1px 3px 0px #0000001A",
  boxShadow: "0px 1px 2px 0px #0000000F",
}

const SaveFilters = ({
  type = "dashboard",
  selectedTab,
  columnSelections,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { dashboards, hierarchy, views } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
    hierarchy: state.hierarchy,
    views: state.views,
  })))

  const {
    currentProduct,
    globalFilters,
    advancedFilters,
    advancedFilterOptions,
    viewMode,
  } = useGlobalFiltersStore(useShallow((state) => ({
    currentProduct: state.currentProduct,
    globalFilters: state.globalFilters,
    advancedFilters: state.advancedFilters,
    advancedFilterOptions: state.advancedFilterOptions,
    viewMode: state.viewMode,
  })))

  const [saveFilterOption, setSaveFilterOption] = useState(SAVE_FILTER_OPTIONS[0])
  const [isSaveFiltersModalOpen, toggleSaveFiltersModal] = useState(false)
  const [isSaveOptionsOpen, toggleSaveOptions] = useState(false)
  const [filterToEdit, setFilterToEdit] = useState(null)

  const { mutateAsync: createFilter, isLoading: isCreateFilterLoading } = useCreateFilter();
  const { mutateAsync: updateFilter, isLoading: isUpdateFilterLoading } = useEditFilter();

  const handleSaveFilterForReports = async (payload) => {
    const config = REPORTS_CONFIG_MAP[selectedTab]
    const fields = parseColumnsForFields(columnSelections, config.ADDITIONAL_FIELDS_IN_API)
    const columnFilters = parseColumnsForFilters(columnSelections)
    const order = parseColumnsForTable({ dimensions: [columnSelections?.order[0]], metrics: [columnSelections?.order[1]] })
    const filterStringWithFields = `${payload.value}&${new URLSearchParams({ fields, columnFilters: JSON.stringify(columnFilters), order: JSON.stringify(order) }).toString()}`

    const payloadWithFields = {
      ...payload,
      value: filterStringWithFields,
    }

    try {
      if (saveFilterOption.name === SAVE_FILTER_OPTIONS[0].name) {
        await updateFilter({
          payload: {
            ...filterToEdit,
            ...payloadWithFields
          },
          filterId: filterToEdit?.filterId
        });
        alert("View updated successfully");
        toggleSaveFiltersModal(false);
        Mixpanel.trackEvent("Filter Saved", {
          'Default view': payload.isDefault ? 'Yes' : 'No'
        });
      } else {
        const { data } = await createFilter({
          ...payloadWithFields,
          dashboardId: selectedTab
        });
        alert("View created successfully");
        toggleSaveFiltersModal(false);
        setSearchParams({
          ...Object.fromEntries([...searchParams]),
          [LOOKER_FILTER_KEYS.FILTER_ID]: data?.filterId,
        });
        Mixpanel.trackEvent("Filter Saved", {
          'Default view': payload.isDefault ? 'Yes' : 'No'
        });
      }
    } catch (error) {
      const { message } = error;
      console.error("Error when creating filter", message);
      alert("Error in creating view", "error");
    }
  }

  const handleSaveFilterForDb = async (payload) => {
    try {
      if (saveFilterOption.name === SAVE_FILTER_OPTIONS[0].name) {
        await updateFilter({
          payload: {
            ...filterToEdit,
            ...payload
          },
          filterId: filterToEdit.filterId
        });
        alert("View updated successfully");
        toggleSaveFiltersModal(false);
        Mixpanel.trackEvent("Filter Saved", {
          'Default view': payload.isDefault ? 'Yes' : 'No'
        });
      } else {
        const { data } = await createFilter({
          ...payload,
          dashboardId:
            Object.fromEntries([...searchParams])[
            LOOKER_FILTER_KEYS.DASHBOARD_ID
            ] || dashboards?.[DASHBOARD_MAP.client]?.id,
        });
        alert("View created successfully");
        toggleSaveFiltersModal(false);
        setSearchParams({
          ...Object.fromEntries([...searchParams]),
          [LOOKER_FILTER_KEYS.FILTER_ID]: data?.filterId,
        });
        Mixpanel.trackEvent("Filter Saved", {
          'Default view': payload.isDefault ? 'Yes' : 'No'
        });
      }
    } catch (error) {
      const { message } = error;
      console.error("Error when creating filter", message);
      alert("Error in creating view", "error");
    }
  };

  const handleSaveFilter = (payload) => {
    if (type === "dashboard") {
      handleSaveFilterForDb(payload)
    } else if (type === "reports") {
      handleSaveFilterForReports(payload)
    }
  }

  const handleSaveFilterOptionChange = (option) => {
    setSaveFilterOption(option)
    toggleSaveOptions(false)
    toggleSaveFiltersModal(true);
    if (option?.title === SAVE_FILTER_OPTIONS[0].title) {
      const toEdit = views?.find(item => item.filterId === Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.FILTER_ID])
      setFilterToEdit(toEdit)
    } else {
      setFilterToEdit(null)
    }
  }

  const checkFilterUniqueness = (name) => {
    return views?.some(item => item.name === name)
  }

  const isMobile = window.innerWidth <= DEVICE_SIZES_PX.MOBILE

  const selection = searchHierarchyData(hierarchy, globalFilters, currentProduct)

  if (!viewMode) {
    return (
      <Button>
        <Icon name="saved" />
        Saved view
      </Button>
    )
  }

  return (
    <SaveFiltersContainer>
      {
        !!viewMode && (
          <ButtonContainer>
            {
              viewMode === "new" && (
                <Button
                  onClick={() => {
                    setSaveFilterOption(SAVE_FILTER_OPTIONS[1])
                    toggleSaveFiltersModal(true);
                    Mixpanel.trackEvent("Save Filter Option Clicked", {
                      "Screen name": getScreenName()
                    });
                  }}
                >
                  <Icon name="file" />
                  {SAVE_FILTER_OPTIONS[1].name}
                </Button>
              )
            }
            {
              viewMode === "update" && (
                <>
                  <Button
                    onClick={() => {
                      toggleSaveOptions(!isSaveOptionsOpen)
                    }}
                  >
                    <Icon name="file" />
                    Save view
                  </Button>
                  {
                    isSaveOptionsOpen && (
                      <Dropdown
                        idKey="name"
                        valueKey="title"
                        options={SAVE_FILTER_OPTIONS}
                        showSelected={false}
                        isOpen
                        onClose={() => toggleSaveOptions(false)}
                        customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                        // selected={compareOption}
                        onChange={handleSaveFilterOptionChange}
                      // displayFormatter={getLegendOption}
                      // customOptionsContainerStyle={
                      //   uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                      //     ? {
                      //       right: 0,
                      //     }
                      //     : {}
                      // }
                      // dropdownButtonStyle={
                      //   uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                      //     ? DROPDOWN_BUTTON_STYLE
                      //     : {}
                      // }
                      />
                    )
                  }
                </>
              )
            }
          </ButtonContainer>
        )
      }
      {
        isSaveFiltersModalOpen && (
          isMobile ? <BottomModal isOpen onClose={() => toggleSaveFiltersModal(false)} style={{ height: "auto" }}>
            <SaveFiltersForm
              type={type}
              title={saveFilterOption?.title}
              selection={selection}
              filter={filterToEdit}
              checkUniqueness={checkFilterUniqueness}
              isLoading={isCreateFilterLoading || isUpdateFilterLoading}
              advancedFilters={advancedFilters}
              advancedFilterOptions={advancedFilterOptions}
              onSubmit={handleSaveFilter}
              onClose={() => toggleSaveFiltersModal(false)}
            />
          </BottomModal> :
            <Modal position="center" className="SaveFilterModal" onClose={() => toggleSaveFiltersModal(false)}>
              <SaveFiltersForm
                type={type}
                title={saveFilterOption?.title}
                selection={selection}
                filter={filterToEdit}
                checkUniqueness={checkFilterUniqueness}
                advancedFilters={advancedFilters}
                advancedFilterOptions={advancedFilterOptions}
                isLoading={isCreateFilterLoading || isUpdateFilterLoading}
                onSubmit={handleSaveFilter}
                onClose={() => toggleSaveFiltersModal(false)}
              />
            </Modal>
        )
      }
    </SaveFiltersContainer>
  );
}

export default SaveFilters;
