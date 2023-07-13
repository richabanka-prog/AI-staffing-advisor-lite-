import React, { useEffect, useState } from 'react';

import { ViewMoreContainer, FilterContainer, ViewMoreDBContainer, ViewMoreDb, ViewMoreFilterDb, LoaderContainer, HeaderMask } from './styles'

import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from "../../constants/AppConstants";
import { LookerEmbedSDK } from '@looker/embed-sdk';
import { Loader } from '../common';

const getLookerFilteWithoutDashboardId = (lookerFilter) => {
  if (!lookerFilter) return {};
  const lookerFilterCopy = { ...lookerFilter };
  delete lookerFilterCopy[LOOKER_FILTER_KEYS.DASHBOARD_ID];
  return lookerFilterCopy;
};

const LOOKER_KEYS_CONV = {
  "agencyId": "agency_id",
  "clientId": "client_id",
  "campaignId": "campaign_id",
  "jobgroupId": "job_group_id",
  "Date": "event_publisher_date"
}
const getLookFilters = (filters) => {
  const finalFilters = {}
  for (let [key, value] of Object.entries(filters)) {
    if (!!LOOKER_KEYS_CONV[key]) {
      finalFilters[`f[filter_data.${LOOKER_KEYS_CONV[key]}]`] = value
    }
  }
  return finalFilters
}

const ViewMore = ({
  dashboards,
  dbDetails,
  lookerFilter
}) => {
  const [dashboard, setDashboard] = useState(null);
  const [filterDb, setFilterDb] = useState(null);
  const [lookerFilters, setLookerFilters] = useState(null);
  const [viewMoreDbId, setViewMoreDbId] = useState("")
  const [isDbSetupDone, toggleDbSetup] = useState(false);
  const [isLookSetupDone, toggleLookSetup] = useState(false);

  const setupDashboard = (d) => {
    console.log('view more dashboard setup done')
    console.timeEnd("perf::dashboard:init")
    setDashboard(d);
  }

  const setupFilterDashboard = (d) => {
    console.log('view more filter dashboard setup done')
    console.timeEnd("perf::look:init")
    setFilterDb(d);
  }

  useEffect(() => {
    console.log('setting id for view more', dashboards?.[dbDetails?.dashboardKey]?.id, dbDetails, dashboards)
    if (!viewMoreDbId && !!dashboards) {
      setViewMoreDbId(dashboards?.[dbDetails?.dashboardKey]?.id)
      console.time("perf::complete-setup")
    }
  }, [dashboards, viewMoreDbId])

  useEffect(() => {
    if (!!viewMoreDbId && !!lookerFilter) {
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
        [LOOKER_FILTER_KEYS.DASHBOARD_ID]: viewMoreDbId
      }
      setLookerFilters(initFilters)
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      console.log("initialising view more dashboard", lookerUrl, viewMoreDbId, lookerFilter)
      console.time("perf::dashboard:init")
      LookerEmbedSDK.init(lookerUrl);
      LookerEmbedSDK.createDashboardWithId(viewMoreDbId)
        .appendTo(document.getElementById("view-more-db"))
        .withClassName("view-more-db-iframe")
        .withFilters(getLookerFilteWithoutDashboardId(initFilters))
        .on("dashboard:run:start", () => {
          console.log("Dashbaord run started")
          console.time("perf::dashboard:run")
        }
        )
        .on("dashboard:run:complete", () => {
          console.log('dashboard run complete')
          toggleDbSetup(true)
          console.timeEnd("perf::dashboard:run")
        }
        )
        .on("dashboard:edit:start", () => {
          console.log("Dashboard edit started")
        }
        )
        .on("dashboard:edit:cancel", () =>
          console.log("dashboard edit cancel")
        )
        .on("dashboard:save:complete", () => {
          console.log("Dashboard save complete")
        }
        )
        .on("dashboard:delete:complete", () =>
          console.log("dashboard delete complete")
        )
        .build()
        .connect()
        .then(setupDashboard)
        .catch((error) => {
          console.error("An unexpected error occurred", error);
        });
    }
  }, [viewMoreDbId, lookerFilter])

  useEffect(() => {
    console.log("Initialising filter look", dbDetails, lookerFilter)
    if (!!dbDetails && !!lookerFilter) {
      let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
      lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
      const initFilters = {
        ...getLookerFilteWithoutDashboardId(lookerFilter),
      }
      const finalFilters = getLookFilters(initFilters)
      console.log("initialising view more filter dashboard", finalFilters)
      console.time("perf::look:init")
      setTimeout(() => {
        LookerEmbedSDK.init(lookerUrl);
        LookerEmbedSDK.createLookWithId("209")
          .withFilters(initFilters)
          .withParams({
            show_title: false,
            "f[filter_data.view_more_filter]": dbDetails.filterConfigKey,
            // "f[filter_data.agency_id]": "ripple",
            ...finalFilters
          })
          .appendTo(document.getElementById("view-more-filter-db"))
          .withClassName("view-more-filter-iframe")
          .on("look:run:start", () => {
            console.log("look run started")
            console.time("perf::look:run")
          })
          .on("look:run:complete", () => {
            console.log('look run complete')
            console.timeEnd("perf::look:run")
            toggleLookSetup(true)
          })
          .on("look:edit:start", () => {
            console.log("look edit started")
          })
          .on("look:edit:cancel", () =>
            console.log("look edit cancel")
          )
          .on("look:save:complete", () => {
            console.log("look save complete")
          })
          .on("look:delete:complete", () =>
            console.log("look delete complete")
          )
          .build()
          .connect()
          .then(setupFilterDashboard)
          .catch((error) => {
            console.error("An unexpected error occurred", error);
          });
      }, 100)
    }
  }, [dbDetails, lookerFilter])

  useEffect(() => {
    console.log('looker filters', lookerFilters);
    console.log('dashboard', dashboard);
    if (!!lookerFilters && !!dashboard) {
      dashboard.updateFilters({
        ...lookerFilters
      })
      dashboard.run()
    }
  }, [lookerFilters])

  useEffect(() => {
    async function listener(event) {
      console.log("view more event", event)
      if (event.data?.type === "viewMoreFilters") {
        console.log("Filter change", event.data)
        // Fetch the Looker API endpoint URL
        let lookerUrl = window.__RUNTIME_CONFIG__ ? window.__RUNTIME_CONFIG__.LOOKER_URL : "";
        lookerUrl = lookerUrl.startsWith("https") ? lookerUrl : `https://${lookerUrl}`
        console.log({ lookerUrl })
        const lookerApiUrl = `${lookerUrl}/api/3.1`;
        console.log({ lookerApiUrl })

        // const lookerApiUrl = 'https://your-looker-instance.com/api/3.1';

        // Set up the API request headers
        const headers = {
          'Content-Type': 'application/json',
        };

        // Make the API call using Fetch or your preferred HTTP library
        fetch(`${lookerApiUrl}/looks/58/run/json`, { headers })
          .then((response) => {
            if (response.ok) {
              console.log("response ok", { response })
              response.json().then(json => {
                console.log("repsonse json", { json })
              })
            } else {
              throw new Error('Failed to fetch Look data');
            }
          })
          .then((lookData) => {
            // Handle the response data
            console.log('Look data:', lookData);
          })
          .catch((error) => {
            console.error('API call failed:', error);
          });










        // const lookerBaseUrl = 'https://your-looker-instance.com';
        // const clientId = 'npZ6jvHPJZqPCmzw6cBp';
        // const clientSecret = '46zK9P4xtPYBxzZ2Dz7PFS8y';

        // // Fetch the access token using client credentials
        // const response = await fetch(`${lookerUrl}/api/3.1/login`, {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json',
        //   },
        //   body: JSON.stringify({
        //     client_id: clientId,
        //     client_secret: clientSecret,
        //   }),
        //   mode: "no-cors"
        // });

        // if (response.ok) {
        //   const { access_token } = await response.json();
        //   console.log({ access_token })
        //   // Make an API call to Looker to fetch the data for the Look
        //   const lookResponse = await fetch(`${lookerUrl}/api/3.1/looks/58/run/json`, {
        //     headers: {
        //       Authorization: `Bearer ${access_token}`,
        //     },
        //     mode: "no-cors"
        //   });

        //   if (lookResponse.ok) {
        //     // Extract the content-disposition header to get the file name
        //     const contentDisposition = lookResponse.headers.get('content-disposition');
        //     const fileName = contentDisposition
        //       ? contentDisposition.split('filename=')[1].replace(/"/g, '')
        //       : 'my_report.csv'; // Default file name if not provided

        //     // Convert the response body to blob
        //     const blob = await lookResponse.blob();

        //     // Create a temporary download link
        //     const downloadLink = document.createElement('a');
        //     downloadLink.href = URL.createObjectURL(blob);
        //     downloadLink.download = fileName;

        //     // Trigger the download
        //     downloadLink.click();

        //     // Clean up the temporary download link
        //     URL.revokeObjectURL(downloadLink.href);
        //   } else {
        //     console.error('Failed to fetch Look data:', lookResponse.statusText);
        //   }
        // } else {
        //   console.error('Failed to obtain access token:', response.statusText);
        // }
        setLookerFilters(lf => ({
          ...lf,
          ...event?.data?.payload,
        }))
      }
    }
    window.addEventListener("message", listener);
    return () => {
      window.removeEventListener("message", listener);
    }
  }, []);

  useEffect(() => {
    if (isDbSetupDone && isLookSetupDone) {
      console.timeEnd("perf::complete-setup")
    }
  }, [isDbSetupDone, isLookSetupDone])

  if (!viewMoreDbId) return null;

  const isSetupDone = isDbSetupDone && isLookSetupDone;

  return (
    <ViewMoreContainer>
      <FilterContainer setupDone={isSetupDone}>
        <ViewMoreFilterDb id="view-more-filter-db" setupDone={isSetupDone}>
          <HeaderMask setupDone={isSetupDone} />
        </ViewMoreFilterDb>
      </FilterContainer>
      <ViewMoreDBContainer>
        {
          !isSetupDone && (
            <LoaderContainer>
              <Loader size='medium' />
            </LoaderContainer>
          )
        }
        <ViewMoreDb id="view-more-db" setupDone={isSetupDone} />
      </ViewMoreDBContainer>
    </ViewMoreContainer>
  );
}

export default ViewMore;
