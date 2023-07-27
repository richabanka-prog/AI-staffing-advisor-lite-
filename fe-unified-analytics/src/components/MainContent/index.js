import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";

import {
  EmptyContainer,
  MainContentContainer
} from './styles'

import Subheader from "../Subheader";
import SubheaderData from "../SubheaderData";
import EmbeddedDashboard from "../EmbeddedDashboard";
import AdvancedFilters from "../AdvancedFilters";
import Loader from "../common/Loader";

import { DATE_OPTIONS, HOME_ADVANCED_FILTERS, formatDate, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { fetchLookerEmbededURL, handleFetchAndSaveAccessToken, fetchHierarchyData } from "../../helpers/commonHelper";

const parseFilterExpressions = ({ key, matcher, value }) => {
  const filterKey = HOME_ADVANCED_FILTERS.find(item => item.key === key).filter
  const split = value.split(",")
  switch (matcher) {
    case "is":
      return { [filterKey]: value }
      break
    case "is not":
      return { [filterKey]: `-${value}` }
      break
    case "contains":
      return { [filterKey]: split.map(item => `%${item}%`).join(",") }
      break
    case `doesn't contain`:
      return { [filterKey]: split.map(item => `-%${item}%`).join(",") }
      break
    case "starts with":
      return { [filterKey]: split.map(item => `${item}%`).join(",") }
      break
    case "ends with":
      return { [filterKey]: split.map(item => `%${item}`).join(",") }
      break
    default:
      return value

  }
}

function MainContent({
  id,
  embedURL,
  lookerFilter,
  localWidgetFilters,
  username,
  isFilterUpdated,
  setIsFilterUpdated,
  entityCountData,
  onEmbeddedUrlLoad,
  onHierarchyDataLoad,
  showPublisherFilter,
}) {
  let [searchParams, setSearchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState(null);
  const [advancedFilters, setAdvancedFilters] = useState([])
  const [isDataLoaded, toggleDataLoaded] = useState(false)

  async function getEmbeddedURL(params) {
    const paramsToPass = {
      ...(params[LOOKER_FILTER_KEYS.CLIENT_ID] && {
        clientIds: params[LOOKER_FILTER_KEYS.CLIENT_ID],
      }),
      ...(params[LOOKER_FILTER_KEYS.AGENCY_ID] && {
        agencyIds: params[LOOKER_FILTER_KEYS.AGENCY_ID],
      }),
      ...(params[LOOKER_FILTER_KEYS.CURRENCY_RATE] && {
        currencyRate: params[LOOKER_FILTER_KEYS.CURRENCY_RATE],
      }),
    };
    const lookerEmbedData = await fetchLookerEmbededURL(paramsToPass);
    console.log({ lookerEmbedData })
    toggleDataLoaded(true)
    const token = localStorage.getItem("accessToken");
    let username = ""
    if (token) {
      username = JSON.parse(atob(token.split(".")[1]))?.name;
    }
    onEmbeddedUrlLoad(lookerEmbedData, username)
    const hierarchyData = await fetchHierarchyData();
    console.log({ hierarchyData })
    onHierarchyDataLoad(hierarchyData)
  }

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
    setIsFilterUpdated(true);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      Date: date,
      dateProjectedSpend: toEndDate,
    });
  };

  const handleFilterSelection = (filters) => {
    console.log("filter selection", { filters })
    setAdvancedFilters(filters)
  }

  const localFilters = useMemo(() => {
    if (!advancedFilters.length) return localWidgetFilters
    const combined = advancedFilters.reduce((acc, item) => ({ ...acc, ...parseFilterExpressions(item) }), {})
    console.log("localfilters", {
      ...localWidgetFilters,
      ...combined
    })
    return {
      ...localWidgetFilters,
      ...combined
    }
  }, [localWidgetFilters, advancedFilters])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = Object.fromEntries([...searchParams]);
        await handleFetchAndSaveAccessToken();
        await getEmbeddedURL(params);
      } catch (error) {
        console.log(error);
      } finally {
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const date = lookerFilter?.Date;
    if (date) {
      const [d1, d2] = date.split(" to ");
      const start = parse(d1?.split(" ")[0], "yyyy-MM-dd", new Date());
      const end = parse(d2?.split(" ")[0], "yyyy-MM-dd", new Date());
      setSelectedDate([start, end]);
    } else {
      setSelectedDate(null);
    }
  }, [lookerFilter]);

  if (!isDataLoaded) {
    return (
      <EmptyContainer>
        <Loader size="medium" />
      </EmptyContainer>
    )
  }

  return (
    <MainContentContainer>
      <SubheaderData
        lookerFilter={lookerFilter}
        entityCountData={entityCountData}
      />
      <Subheader
        name={username}
        selectedDate={selectedDate}
        onDateChange={onDateChange}
      />
      <AdvancedFilters
        onChange={handleFilterSelection}
        showPublisherFilter={showPublisherFilter}
        className="AdvancedFilters_Main"
      />
      <EmbeddedDashboard
        id={id}
        embedURL={embedURL}
        lookerFilter={lookerFilter}
        localWidgetFilters={localFilters}
        isFilterUpdated={isFilterUpdated}
      />
    </MainContentContainer>
  );
}

export default MainContent;
