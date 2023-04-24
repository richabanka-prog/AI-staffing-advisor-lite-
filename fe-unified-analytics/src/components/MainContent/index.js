import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
<<<<<<< HEAD
=======
import { LookerEmbedSDK } from "@looker/embed-sdk";
>>>>>>> 56bdcf3 (Date filter retention)
import { parse } from 'date-fns'

import "./styles.css";
import Subheader from "../Subheader";
import SubheaderData from "../SubheaderData";
import EmbeddedDashboard from "../EmbeddedDashboard";

function MainContent({
  embedURL,
  lookerFilter,
  localWidgetFilters,
  updateFilter,
  username,
  hierarchyData,
  isFilterUpdated,
  setIsFilterUpdated,
}) {
  let [searchParams, setSearchParams] = useSearchParams();
  const [selectedDate, setSelectedDate] = useState(null);

  const onDateChange = (date) => {
    // updateFilter((f) => ({ ...f, Date: date }));
    setIsFilterUpdated(true);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      Date: date
    })
  };

  useEffect(() => {
    // const params = Object.fromEntries([...searchParams]);
    const date = lookerFilter?.Date;
    if (date) {
      const [d1, d2] = date.split(' to ');
      const start = parse(d1?.split(' ')[0], 'yyyy-MM-dd', new Date());
      const end = parse(d2?.split(' ')[0], 'yyyy-MM-dd', new Date())
      setSelectedDate([start, end])
    } else {
      setSelectedDate(null);
    }
  }, [lookerFilter]);

  return (
    <div className="MainContent">
      {/* <SubheaderData
        lookerFilter={lookerFilter}
        hierarchyData={hierarchyData}
      /> */}
      <Subheader
        name={username}
        selectedDate={selectedDate}
        onDateChange={onDateChange}
      />
      <EmbeddedDashboard
        embedURL={embedURL}
        lookerFilter={lookerFilter}
        localWidgetFilters={localWidgetFilters}
        // updateFilter={updateFilter}
        isFilterUpdated={isFilterUpdated}
        setIsFilterUpdated={setIsFilterUpdated}
      />
    </div>
  );
}

export default MainContent;
