import React, { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { CRMContainer, EmptyContainer } from "./styles";

import Subheader from "../../components/Subheader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Loader from "../../components/common/Loader";

import Mixpanel from "../../services/MixPanel";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { getItemFromLocalStorage } from "../../helpers/commonHelper";
import { LOOKER_ACCESS_TOKEN_LS_KEY } from "../../constants/AppConstants";

const CRM = ({ viewMode, localWidgetFilters }) => {
  const [isDbLoading, toggleDbLoad] = useState(false);

  const combinedFilters = useMemo(() => {
    return {
      ...localWidgetFilters,
      lookerAccessToken: getItemFromLocalStorage(LOOKER_ACCESS_TOKEN_LS_KEY),
    };
  }, [localWidgetFilters]);

  const { embedUrl } = useGlobalDataStore(
    useShallow((state) => ({
      embedUrl: state.embedUrl,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  useEffect(() => {
    Mixpanel.trackEvent("CRM Analytics Opened", {});
  }, []);

  return (
    <CRMContainer>
      <Subheader
        selectedDate={null}
        viewMode={viewMode}
        onDateChange={() => {}}
        datePickerDisabled={isDbLoading}
      />
      {!!embedUrl && (
        <EmbeddedDashboard
          embedURL={embedUrl}
          lookerFilter={globalFilters}
          localWidgetFilters={combinedFilters}
          onDbLoad={toggleDbLoad}
        />
      )}
      {!embedUrl && (
        <EmptyContainer>
          <Loader size="medium" />
        </EmptyContainer>
      )}
    </CRMContainer>
  );
};

export default CRM;
