import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "react-query";
import * as Sentry from "@sentry/react";

import MainApp from "./components/MainApp";
import { AuthenticatedRoute } from "./components/common";
import PageNotFound from "./components/PageNotFound";
import TimeDistributionWidget from "./widgets/TimeDistributionWidget";
import GeographicDistributionWidget from "./widgets/GeographicDistributionWidget";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      enabled:
        !!localStorage.getItem("accessToken") &&
        !!localStorage.getItem("lookerAccessToken"),
    },
  },
});

const SentryRoutes = Sentry.withSentryReactRouterV6Routing(Routes);

function App() {
  return (
    <GeographicDistributionWidget
      uiConfig={{ width: 700 }}
      filters={{
        country: "",
        metric: "Spend",
      }}
      config={{
        showTitle: false,
        title: "Geographic distribution on",
        optionSelection: false,
        countrySelection: false,
        countryTargetKey: "view_normalised_tracking_event.joveo_country",
        countryValueKey: "value",
        stateTargetKey: "view_normalised_tracking_event.joveo_state",
        stateValueKey: "value",
        hcTargetKey: "view_normalised_tracking_event.hc_key",
        hcValueKey: "value",
        metricTargetKey: "view_normalised_tracking_event.dimension_1",
        metricValueKey: "value",
        countryFilter: true,
        lookerFilters: [
          {
            key: "country",
            filterTargetKey: "view_normalised_tracking_event.joveo_country",
            filterValueKey: "value",
          },
        ],
        filtersToUpdate: [
          {
            name: "countryFilter",
          },
        ],
        viewMore: false,
      }}
      data={[
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Ibaraki",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-ib",
            filterable_value: '"jp-ib"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 25506.84,
            rendered: "25,506.84",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "California",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ca",
            filterable_value: '"us-ca"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 21236.81,
            rendered: "21,236.81",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Saitama",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-st",
            filterable_value: '"jp-st"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 19200,
            rendered: "19,200",
            filterable_value: "19200.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Chiba",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-ch",
            filterable_value: '"jp-ch"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 16000,
            rendered: "16,000",
            filterable_value: "16000.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "New York",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ny",
            filterable_value: '"us-ny"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 8054.09,
            rendered: "8,054.09",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Niigata",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-ni",
            filterable_value: '"jp-ni"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 8000,
            rendered: "8,000",
            filterable_value: "8000.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tokyo",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-tk",
            filterable_value: '"jp-tk"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 6200,
            rendered: "6,200",
            filterable_value: "6200.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Texas",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-tx",
            filterable_value: '"us-tx"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 6166.53,
            rendered: "6,166.53",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Florida",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-fl",
            filterable_value: '"us-fl"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5972.96,
            rendered: "5,972.96",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Fukuoka",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-fo",
            filterable_value: '"jp-fo"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5940,
            rendered: "5,940",
            filterable_value: "5940.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Osaka",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-os",
            filterable_value: '"jp-os"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5840,
            rendered: "5,840",
            filterable_value: "5840.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Gunma",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-3480",
            filterable_value: '"jp-3480"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5400,
            rendered: "5,400",
            filterable_value: "5400.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Pennsylvania",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-pa",
            filterable_value: '"us-pa"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5213.08,
            rendered: "5,213.08",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Ohio",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-oh",
            filterable_value: '"us-oh"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5158.56,
            rendered: "5,158.56",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Aichi",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-ai",
            filterable_value: '"jp-ai"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5040,
            rendered: "5,040",
            filterable_value: "5040.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Kochi",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-kc",
            filterable_value: '"jp-kc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4930.15,
            rendered: "4,930.15",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "New Jersey",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-nj",
            filterable_value: '"us-nj"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4746.98,
            rendered: "4,746.98",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "North Carolina",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-nc",
            filterable_value: '"us-nc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4588.83,
            rendered: "4,588.83",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Georgia",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ga",
            filterable_value: '"us-ga"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4432.03,
            rendered: "4,432.03",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Kanagawa",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-kn",
            filterable_value: '"jp-kn"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4250,
            rendered: "4,250",
            filterable_value: "4250.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Shiga",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-sh",
            filterable_value: '"jp-sh"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4179.15,
            rendered: "4,179.15",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Kyoto",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-ky",
            filterable_value: '"jp-ky"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4125,
            rendered: "4,125",
            filterable_value: "4125.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Illinois",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-il",
            filterable_value: '"us-il"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4088.46,
            rendered: "4,088.46",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Washington",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-wa",
            filterable_value: '"us-wa"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 3788.07,
            rendered: "3,788.07",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Mie",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-me",
            filterable_value: '"jp-me"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 3400,
            rendered: "3,400",
            filterable_value: "3400.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Michigan",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-mi",
            filterable_value: '"us-mi"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 3148.85,
            rendered: "3,148.85",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Arizona",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-az",
            filterable_value: '"us-az"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 3137.29,
            rendered: "3,137.29",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Nara",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-nr",
            filterable_value: '"jp-nr"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 3120,
            rendered: "3,120",
            filterable_value: "3120.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tennessee",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-tn",
            filterable_value: '"us-tn"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2846.2,
            rendered: "2,846.2",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Ontario",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-on",
            filterable_value: '"ca-on"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2842.9,
            rendered: "2,842.9",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Miyagi",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-mg",
            filterable_value: '"jp-mg"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2750,
            rendered: "2,750",
            filterable_value: "2750.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Wisconsin",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-wi",
            filterable_value: '"us-wi"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2608.51,
            rendered: "2,608.51",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Okinawa",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-3302",
            filterable_value: '"jp-3302"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2600,
            rendered: "2,600",
            filterable_value: "2600.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Massachusetts",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ma",
            filterable_value: '"us-ma"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2424.05,
            rendered: "2,424.05",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Oklahoma",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ok",
            filterable_value: '"us-ok"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2323.32,
            rendered: "2,323.32",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Alabama",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-al",
            filterable_value: '"us-al"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2133.74,
            rendered: "2,133.74",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Louisiana",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-la",
            filterable_value: '"us-la"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2093.52,
            rendered: "2,093.52",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Maryland",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-md",
            filterable_value: '"us-md"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 2071.77,
            rendered: "2,071.77",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Colorado",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-co",
            filterable_value: '"us-co"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1998.3,
            rendered: "1,998.3",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tottori",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-tt",
            filterable_value: '"jp-tt"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1990.7,
            rendered: "1,990.7",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Virginia",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-va",
            filterable_value: '"us-va"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1897.01,
            rendered: "1,897.01",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Kumamoto",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-km",
            filterable_value: '"jp-km"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1800,
            rendered: "1,800",
            filterable_value: "1800.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Shimane",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-sm",
            filterable_value: '"jp-sm"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1800,
            rendered: "1,800",
            filterable_value: "1800.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Yamaguchi",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-yc",
            filterable_value: '"jp-yc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1750,
            rendered: "1,750",
            filterable_value: "1750.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Alberta",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-ab",
            filterable_value: '"ca-ab"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1574.23,
            rendered: "1,574.23",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "South Carolina",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-sc",
            filterable_value: '"us-sc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1521.83,
            rendered: "1,521.83",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United Kingdom",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "England",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "gb-eng",
            filterable_value: '"gb-eng"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1501.8,
            rendered: "1,501.8",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Toyama",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-ty",
            filterable_value: '"jp-ty"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1494,
            rendered: "1,494",
            filterable_value: "1494.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Arkansas",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ar",
            filterable_value: '"us-ar"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1379.15,
            rendered: "1,379.15",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Oita",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-ot",
            filterable_value: '"jp-ot"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1375,
            rendered: "1,375",
            filterable_value: "1375.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tochigi",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-tc",
            filterable_value: '"jp-tc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1375,
            rendered: "1,375",
            filterable_value: "1375.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Shizuoka",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-sz",
            filterable_value: '"jp-sz"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1375,
            rendered: "1,375",
            filterable_value: "1375.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "British Columbia",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-bc",
            filterable_value: '"ca-bc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1274.39,
            rendered: "1,274.39",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Utah",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ut",
            filterable_value: '"us-ut"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1246.57,
            rendered: "1,246.57",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Connecticut",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ct",
            filterable_value: '"us-ct"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1235.94,
            rendered: "1,235.94",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Miyazaki",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-mz",
            filterable_value: '"jp-mz"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1180.14,
            rendered: "1,180.14",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Minnesota",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-mn",
            filterable_value: '"us-mn"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1139.98,
            rendered: "1,139.98",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Oregon",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-or",
            filterable_value: '"us-or"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 1123.04,
            rendered: "1,123.04",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Missouri",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-mo",
            filterable_value: '"us-mo"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 999.25,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Rhode Island",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ri",
            filterable_value: '"us-ri"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 921.21,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Nevada",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-nv",
            filterable_value: '"us-nv"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 867.6,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Fukushima",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-fs",
            filterable_value: '"jp-fs"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 800,
            filterable_value: "800.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Kansas",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ks",
            filterable_value: '"us-ks"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 789.78,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Quebec",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-qc",
            filterable_value: '"ca-qc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 742.34,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Hiroshima",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-hs",
            filterable_value: '"jp-hs"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 721.07,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Nagano",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-nn",
            filterable_value: '"jp-nn"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 547.93,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Manitoba",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-mb",
            filterable_value: '"ca-mb"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 499.25,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Indiana",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-in",
            filterable_value: '"us-in"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 456.25,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-mx",
            filterable_value: '"mx-mx"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 446.08,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Fukui",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-fi",
            filterable_value: '"jp-fi"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 375,
            filterable_value: "375.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Saskatchewan",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-sk",
            filterable_value: '"ca-sk"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 332.17,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Delaware",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-de",
            filterable_value: '"us-de"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 330.2,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Nova Scotia",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-ns",
            filterable_value: '"ca-ns"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 311.86,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tlaxcala",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-tl",
            filterable_value: '"mx-tl"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 308.35,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Montana",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-mt",
            filterable_value: '"us-mt"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 303.48,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Okayama",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-oy",
            filterable_value: '"jp-oy"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 250,
            filterable_value: "250.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Ishikawa",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-is",
            filterable_value: '"jp-is"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 243.36,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Iowa",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ia",
            filterable_value: '"us-ia"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 236.96,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Santa Fe",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-sf",
            filterable_value: '"ar-sf"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 197.16,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Baja California",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-bc",
            filterable_value: '"mx-bc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 175.56,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Puebla",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-pu",
            filterable_value: '"mx-pu"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 143.27,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tucuman",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-tm",
            filterable_value: '"ar-tm"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 142.8,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Hokkaido",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-hk",
            filterable_value: '"jp-hk"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 120,
            filterable_value: "120.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Kentucky",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ky",
            filterable_value: '"us-ky"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 115.54,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Idaho",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-id",
            filterable_value: '"us-id"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 113.87,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Coahuila",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-co",
            filterable_value: '"mx-co"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 93.72,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Washington, D.C.",
            filterable_value: '"Washington, D.C."',
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-dc",
            filterable_value: '"us-dc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 93.16,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Entre Rios",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-er",
            filterable_value: '"ar-er"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 91.44,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Guanajuato",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-gj",
            filterable_value: '"mx-gj"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 90.8,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Nuevo Leon",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-nl",
            filterable_value: '"mx-nl"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 84.76,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Morelos",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-mo",
            filterable_value: '"mx-mo"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 82.1,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Chaco",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-cc",
            filterable_value: '"ar-cc"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 81.51,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Chubut",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-ch",
            filterable_value: '"ar-ch"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 81.27,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tamaulipas",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-tm",
            filterable_value: '"mx-tm"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 78.18,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Buenos Aires F.D.",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-df",
            filterable_value: '"ar-df"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 77.01,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Michoacan",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-mi",
            filterable_value: '"mx-mi"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 75.33,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Salta",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-sa",
            filterable_value: '"ar-sa"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 54.69,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Mexico City",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-df",
            filterable_value: '"mx-df"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 53.64,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Queretaro",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-qt",
            filterable_value: '"mx-qt"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 52.82,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United Kingdom",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Scotland",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "gb-sct",
            filterable_value: '"gb-sct"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 47.64,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Veracruz",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-ve",
            filterable_value: '"mx-ve"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 47.59,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Sinaloa",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-si",
            filterable_value: '"mx-si"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 45.9,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Jalisco",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-ja",
            filterable_value: '"mx-ja"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 44.66,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Sonora",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-so",
            filterable_value: '"mx-so"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 44.07,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Cordoba",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-cb",
            filterable_value: '"ar-cb"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 42.6,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Tabasco",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-tb",
            filterable_value: '"mx-tb"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 42.04,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Canada",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "New Brunswick",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ca-nb",
            filterable_value: '"ca-nb"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 41.66,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Chiapas",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-cs",
            filterable_value: '"mx-cs"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 38.17,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Buenos Aires",
          },
          "view_normalised_tracking_event.hc_key": {
            value: null,
            filterable_value: "NULL",
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 36.16,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Misiones",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-mn",
            filterable_value: '"ar-mn"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 34.76,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Hawaii",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-hi",
            filterable_value: '"us-hi"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 33.5,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Nayarit",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-na",
            filterable_value: '"mx-na"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 32.71,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Argentina",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Mendoza",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "ar-mz",
            filterable_value: '"ar-mz"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 29.03,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Hidalgo",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-hg",
            filterable_value: '"mx-hg"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 21.45,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Mississippi",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ms",
            filterable_value: '"us-ms"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 21.21,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Oaxaca",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-oa",
            filterable_value: '"mx-oa"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 19.06,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "New Hampshire",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-nh",
            filterable_value: '"us-nh"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 18.45,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "San Luis Potosi",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-sl",
            filterable_value: '"mx-sl"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 17.72,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Aguascalientes",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-ag",
            filterable_value: '"mx-ag"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 16.64,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Chihuahua",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-ch",
            filterable_value: '"mx-ch"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 15.67,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Yucatan",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-yu",
            filterable_value: '"mx-yu"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 14.48,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Quintana Roo",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-qr",
            filterable_value: '"mx-qr"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 14.33,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Zacatecas",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-za",
            filterable_value: '"mx-za"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 13.75,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Durango",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-dg",
            filterable_value: '"mx-dg"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 11.35,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Guerrero",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-gr",
            filterable_value: '"mx-gr"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 8.75,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Colima",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-cl",
            filterable_value: '"mx-cl"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 8.42,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Baja California Sur",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-bs",
            filterable_value: '"mx-bs"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 5.22,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Mexico",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Campeche",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "mx-cm",
            filterable_value: '"mx-cm"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 4.88,
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Nebraska",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-ne",
            filterable_value: '"us-ne"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 0,
            filterable_value: "0.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United Kingdom",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Wales",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "gb-wls",
            filterable_value: '"gb-wls"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 0,
            filterable_value: "0.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "Japan",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "Kagoshima",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "jp-3457",
            filterable_value: '"jp-3457"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 0,
            filterable_value: "0.0",
          },
        },
        {
          "view_normalised_tracking_event.joveo_country": {
            value: "United States",
          },
          "view_normalised_tracking_event.joveo_state": {
            value: "New Mexico",
          },
          "view_normalised_tracking_event.hc_key": {
            value: "us-nm",
            filterable_value: '"us-nm"',
          },
          "view_normalised_tracking_event.currency": {
            value: "$",
          },
          "view_normalised_tracking_event.dimension_1": {
            value: 0,
            filterable_value: "0.0",
          },
        },
      ]}
    />
  );
}
export default App;
