export const DUMMY_BID_UPDATE_DATA = [
    // January 2025 - Data with significant open/close gaps for better visibility
    {
      marketCPA: 240,
      targetCPA: 180,
      currentCPAMin: 48,
      currentCPAMax: 49,
      newApplications: 24,
      applicationsChange: "+4 from last bid",
      progress: "244/430 achieved",
      date: "2025-01-01T00:00:00Z",
      open: 35.0,
      close: 45.0, // +10 gap (bullish)
      volume: 1450,
    },
    {
      date: "2025-01-02T00:00:00Z",
      open: 45.0,
      close: 25.0, // -20 gap (bearish)
      volume: 1680,
    },
    {
      date: "2025-01-03T00:00:00Z",
      open: 25.0,
      close: 85.0, // +60 gap (bullish)
      volume: 1920,
    },
    {
      date: "2025-01-06T00:00:00Z",
      open: 85.0,
      close: 45.0, // -40 gap (bearish)
      volume: 2150,
    },
    {
      date: "2025-01-07T00:00:00Z",
      open: 45.0,
      close: 55.0, // +10 gap (bullish)
      volume: 2380,
    },
    {
      date: "2025-01-08T00:00:00Z",
      open: 55.0,
      close: 75.0, // +20 gap (bullish)
      volume: 2610,
    },
    {
      date: "2025-01-09T00:00:00Z",
      open: 75.0,
      close: 35.0, // -40 gap (bearish)
      volume: 2840,
    },
    {
      date: "2025-01-10T00:00:00Z",
      open: 35.0,
      close: 95.0, // +60 gap (bullish)
      volume: 3070,
    },
    {
      date: "2025-01-13T00:00:00Z",
      open: 95.0,
      close: 85.0, // -10 gap (bearish)
      volume: 2890,
    },
    {
      date: "2025-01-14T00:00:00Z",
      open: 85.0,
      close: 125.0, // +40 gap (bullish)
      volume: 3120,
    },
    {
      date: "2025-01-15T00:00:00Z",
      open: 125.0,
      close: 105.0, // -20 gap (bearish)
      volume: 3350,
    },
    {
      date: "2025-01-16T00:00:00Z",
      open: 105.0,
      close: 115.0, // +10 gap (bullish)
      volume: 3580,
    },
    {
      date: "2025-01-17T00:00:00Z",
      open: 115.0,
      close: 175.0, // +60 gap (bullish)
      volume: 3810,
    },
    {
      date: "2025-01-20T00:00:00Z",
      open: 175.0,
      close: 155.0, // -20 gap (bearish)
      volume: 3640,
    },
    {
      date: "2025-01-21T00:00:00Z",
      open: 155.0,
      close: 195.0, // +40 gap (bullish)
      volume: 3870,
    },
    {
      date: "2025-01-22T00:00:00Z",
      open: 195.0,
      close: 185.0, // -10 gap (bearish)
      volume: 4100,
    },
    {
      date: "2025-01-23T00:00:00Z",
      open: 185.0,
      close: 125.0, // -60 gap (bearish)
      volume: 4330,
    },
    {
      date: "2025-01-24T00:00:00Z",
      open: 125.0,
      close: 145.0, // +20 gap (bullish)
      volume: 4560,
    },
    {
      date: "2025-01-27T00:00:00Z",
      open: 145.0,
      close: 155.0, // +10 gap (bullish)
      volume: 4390,
    },
    {
      date: "2025-01-28T00:00:00Z",
      open: 155.0,
      close: 115.0, // -40 gap (bearish)
      volume: 4620,
    },
    {
      date: "2025-01-29T00:00:00Z",
      open: 115.0,
      close: 175.0, // +60 gap (bullish)
      volume: 4850,
    },
    {
      date: "2025-01-30T00:00:00Z",
      open: 175.0,
      close: 155.0, // -20 gap (bearish)
      volume: 5080,
    },
    {
      date: "2025-01-31T00:00:00Z",
      open: 155.0,
      close: 165.0, // +10 gap (bullish)
      volume: 5310,
    },
    // Additional entries with varied gaps
    {
      date: "2025-01-04T00:00:00Z",
      open: 70.0,
      close: 30.0, // -40 gap (bearish)
      volume: 890,
    },
    {
      date: "2025-01-05T00:00:00Z",
      open: 30.0,
      close: 50.0, // +20 gap (bullish)
      volume: 720,
    },
    {
      date: "2025-01-11T00:00:00Z",
      open: 90.0,
      close: 80.0, // -10 gap (bearish)
      volume: 1140,
    },
    {
      date: "2025-01-12T00:00:00Z",
      open: 80.0,
      close: 140.0, // +60 gap (bullish)
      volume: 980,
    },
    {
      date: "2025-01-18T00:00:00Z",
      open: 140.0,
      close: 100.0, // -40 gap (bearish)
      volume: 1560,
    },
    {
      date: "2025-01-19T00:00:00Z",
      open: 100.0,
      close: 120.0, // +20 gap (bullish)
      volume: 1290,
    },
    {
      date: "2025-01-25T00:00:00Z",
      open: 150.0,
      close: 160.0, // +10 gap (bullish)
      volume: 1870,
    },
    {
      date: "2025-01-26T00:00:00Z",
      open: 160.0,
      close: 100.0, // -60 gap (bearish)
      volume: 1650,
    },
    // February entries with large gaps
    {
      date: "2025-02-01T00:00:00Z",
      open: 100.0,
      close: 140.0, // +40 gap (bullish)
      volume: 1890,
    },
    {
      date: "2025-02-02T00:00:00Z",
      open: 140.0,
      close: 150.0, // +10 gap (bullish)
      volume: 2100,
    },
    {
      date: "2025-02-03T00:00:00Z",
      open: 150.0,
      close: 90.0, // -60 gap (bearish)
      volume: 2280,
    },
  ];
  
  export const BID_UPDATE_CONFIG = {
    title: "Realtime Bid Updates",
    showTitle: true,
    marketCPAKey: "marketCPA",
    targetCPAKey: "targetCPA",
    currentCPAMinKey: "currentCPAMin",
    currentCPAMaxKey: "currentCPAMax",
    newApplicationsKey: "newApplications",
    applicationsChangeKey: "applicationsChange",
    progressKey: "progress",
    dateKey: "date",
    openKey: "open",
    closeKey: "close",
    volumeKey: "volume",
  };