import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  parse,
  startOfWeek,
  startOfMonth,
  endOfMonth,
  endOfWeek,
} from "date-fns";

import { AnalyticsContainer } from "./styles";

import Subheader from "../Subheader";
import SubheaderData from "../SubheaderData";
import EmbeddedDashboard from "../EmbeddedDashboard";

import { DATE_OPTIONS, formatDate } from "../../constants/AppConstants";

function Analytics({
  id,
  embedURL,
  lookerFilter,
  localWidgetFilters,
  username,
  isFilterUpdated,
  setIsFilterUpdated,
  entityCountData,
}) {
  let [searchParams, setSearchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState(null);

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

  return (
    <AnalyticsContainer>
      <SubheaderData
        lookerFilter={lookerFilter}
        entityCountData={entityCountData}
      />
      <Subheader
        name={username}
        selectedDate={selectedDate}
        onDateChange={onDateChange}
      />
      <EmbeddedDashboard
        id={id}
        embedURL={embedURL}
        lookerFilter={lookerFilter}
        localWidgetFilters={localWidgetFilters}
        // updateFilter={updateFilter}
        isFilterUpdated={isFilterUpdated}
        setIsFilterUpdated={setIsFilterUpdated}
      />
    </AnalyticsContainer>
  );
}

export default Analytics;
