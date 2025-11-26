import React, { useMemo, useState } from "react";
import {
  ChatbotAnalyticsContainer,
  ContentContainer,
  EmptyContainer,
  HeaderContainer,
  Row,
  SkeletonContainer,
} from "./styles";
import { PROGRAMMATIC_IDENTIFIERS } from "../../constants/AppConstants";
import Subheader from "../../components/common/Subheader";
import { getSelectedEntityName } from "../../utils/searchHelpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { useShallow } from "zustand/react/shallow";
import Loader from "../../components/common/Loader";
import { CHATBOT_ANALYTICS_WIDGETS } from "./helpers";

const ChatbotAnalytics = () => {
  const { hierarchy, products, apiDashboards, weekStart } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      products: state.products,
      apiDashboards: state.apiDashboards,
      weekStart: state.weekStart,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const isLoading = !products?.length || !hierarchy;

  const uiConfig = useMemo(() => ({
    width: window?.innerWidth || 0,
  }), []);

  return (
    <ChatbotAnalyticsContainer>
      <HeaderContainer>
        <Subheader
          title="Chatbot Analytics"
          entity={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              PROGRAMMATIC_IDENTIFIERS
            ).name
          }
          entityType={
            getSelectedEntityName(
              hierarchy,
              globalFilters,
              PROGRAMMATIC_IDENTIFIERS
            ).type
          }
          //  filtersDisabled={Object.values(loaders).some(Boolean)}
          showSaveSchedule={false}
        />
      </HeaderContainer>
      {/* <FiltersContainer>
     <AdvancedFilters
       filters={advancedFilterOptions}
       onChange={setAdvancedFilters}
       value={advancedFilters}
       disabled={Object.values(loaders).some(Boolean)}
       fetchSuggestionsFromParent
       suggestionsFromParent={suggestions}
       onExternalSearchChange={handleFilterSearchTextChange}
     />
   </FiltersContainer> */}
      <ContentContainer>
        {!!CHATBOT_ANALYTICS_WIDGETS?.length &&
          CHATBOT_ANALYTICS_WIDGETS?.map((row, index) => (
            <Row key={row[0]?.widgetId} index={index} style={{ height: "800px" }}>
              {row.map((widget) => (
                <SkeletonContainer
                  style={{ flex: widget.widgetPosition.width }}
                  key={widget.widgetId}
                >
                  <widget.Component data={widget.data} config={widget.config} uiConfig={uiConfig}/>
                </SkeletonContainer>
              ))}
            </Row>
          ))}
        {isLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
        {/* {isDownloadPopupOpen && (
          <Modal
            position="center"
            className="WidgetDownloadModal"
            onClose={toggleDownloadPopup}
          >
            <ReportDownloadForm
              options={DOWNLOAD_FORMAT_OPTIONS}
              showLoadingIcon
              isLoading={isDownloading}
              onSubmit={handleDownloadSubmit}
              onClose={() => {
                toggleDownloadPopup(false);
              }}
            />
          </Modal>
        )} */}
      </ContentContainer>
    </ChatbotAnalyticsContainer>
  );
};

export default ChatbotAnalytics;
