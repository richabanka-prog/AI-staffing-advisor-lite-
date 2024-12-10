import React, { useState, useEffect, useMemo } from "react";
import { useShallow } from 'zustand/react/shallow';
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";
import { useSearchParams } from "react-router-dom";

import {
  UnifiedViewContainer,
  ContentContainer,
  EmptyContainer,
  HeaderContainer,
} from "./styles";

import Subheader from "../../components/common/Subheader";
import Loader from "../../components/common/Loader";
import EmbeddedDashboard from "../../components/EmbeddedDashboard";
import Upgrade from "../Upgrade";

import { getFiltersForDashboard } from "./helpers"
import { useGlobalDataStore, useGlobalFiltersStore } from '../../stores/global';
import { DATE_OPTIONS, LOOKER_FILTER_KEYS, UNIFIED_VIEW_IDENTIFIERS } from "../../constants/AppConstants";
import { formatDate } from "../../utils/dateHelpers";
import Mixpanel from "../../services/MixPanel";
import { getSelectedEntityName, searchHierarchyAcrossProducts } from "../../utils/searchHelpers";
import { onTrackMixPanelEvent } from "../../helpers/eventHandler";


const UnifiedView = ({
  localWidgetFilters,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const { views, products, hierarchy } = useGlobalDataStore(
    useShallow((state) => ({
      views: state.views,
      products: state.products,
      hierarchy: state.hierarchy,
    }))
  );

  const {
    globalFilters,
    embedUrl,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      embedUrl: state.embedUrl,
    }))
  );

  const [selectedDate, setSelectedDate] = useState(null);
  const [isDbLoading, toggleDbLoading] = useState(false)

  const combinedFilters = useMemo(() => {
    const combined = {
      ...getFiltersForDashboard(localWidgetFilters),
    }
    return combined
  }, [localWidgetFilters])

  const onDateChange = (date, option) => {
    console.log("in date change", date);
    let toEndDate = date;
    if (option.key === "this week" || option.key === "this month") {
      const start =
        option.key === "this week"
          ? startOfWeek(new Date(), { weekStartsOn: 1 })
          : startOfMonth(new Date());
      const end =
        option.key === "this week"
          ? endOfWeek(new Date(), { weekStartsOn: 1 })
          : endOfMonth(new Date());
      toEndDate = `${formatDate(start, "start")} to ${formatDate(end, "end")}`;
    }
    if (option.key === "custom") {
      const dateOption = DATE_OPTIONS.find((item) => item.key === "this month");
      if (date === dateOption.getDateFilterString()) {
        toEndDate = dateOption.getDateFilterStringTillEnd();
      }
    }
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      Date: date,
      dateProjectedSpend: toEndDate,
    });
    onTrackMixPanelEvent(
      "Date filter selected",
      {
        "Screen name": "Programmatic Analytics",
        "Date Selected": date
      }
    );
  };

  useEffect(() => {
    if (!!globalFilters) {
      const {
        [LOOKER_FILTER_KEYS.DATE]: date,
      } = globalFilters;
      if (date) {
        const [d1, d2] = date.split(" to ");
        const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
        const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
        setSelectedDate([start, end]);
      } else {
        setSelectedDate(null);
      }
    }
  }, [globalFilters]);

  useEffect(() => {
    Mixpanel.trackEvent("Career Site Analytics Opened", {});
  }, []);

  const isLoading = !products?.length || !hierarchy || !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID];

  const isLocked = !products?.length ||
    !hierarchy ||
    !globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID] ||
    !products.find(item => item.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey) ||
    !hierarchy?.[UNIFIED_VIEW_IDENTIFIERS.productKey]?.find(item => item?.id === globalFilters[LOOKER_FILTER_KEYS.ACCOUNT_ID]);

  if (isLocked && !isLoading) {
    const results = searchHierarchyAcrossProducts(hierarchy, globalFilters)
    const entity = results?.name?.[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID] || results?.name?.[LOOKER_FILTER_KEYS.ACCOUNT_ID] || ""
    return (
      <Upgrade
        entity={entity}
        {...UNIFIED_VIEW_IDENTIFIERS.unlockDetails}
      />
    )
  }

  return (
    <UnifiedViewContainer>
      <HeaderContainer>
        <Subheader
          views={views}
          entity={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).name}
          entityType={getSelectedEntityName(hierarchy, globalFilters, UNIFIED_VIEW_IDENTIFIERS).type}
          showWelcomeText
        />
      </HeaderContainer>
      <ContentContainer>
        {/* <div style={{ display: "flex", flexDirection: "column", gap: "1rem", overflow: "auto" }}>
          <div style={{ display: "flex", gap: "1rem", height: "50vh" }}>
            <ClickApplyHireWidget
              data={CLICK_APPLY_HIRE_DATA}
              config={CLICK_APPLY_HIRE_CONFIG}
            />
          </div>
        </div> */}
        {
          (!!embedUrl && !isLoading && !isLocked) && (
            <EmbeddedDashboard
              embedURL={embedUrl}
              lookerFilter={globalFilters}
              localWidgetFilters={combinedFilters}
              onDbLoad={toggleDbLoading}
            />
          )
        }
        {
          isLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </UnifiedViewContainer>
  );
};

export default UnifiedView;
