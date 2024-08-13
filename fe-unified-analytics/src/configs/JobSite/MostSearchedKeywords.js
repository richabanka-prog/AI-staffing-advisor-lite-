export const MOST_SEARCHED_CONFIG = {
  showTitle: true,
  title: "Most searched keywords",
  columns: [
    {
      title: "Keywords",
      dataTargetKey: "most_searched_keywords.keywords",
      dataValueKey: "value",
    },
    {
      title: "CTR",
      dataTargetKey: "most_searched_keywords.ctr",
      dataValueKey: "value",
    },
    {
      title: "Search depth",
      dataTargetKey: "most_searched_keywords.search_depth",
      dataValueKey: "value",
    },
    {
      title: "Conversion",
      dataTargetKey: "most_searched_keywords.conversion",
      dataValueKey: "value",
    },
  ],
};

export const MOST_SEARCHED_DATA = [
  {
      "most_searched_keywords.keywords": {
          "value": "enginner5"
      },
      "most_searched_keywords.search_depth": {
          "value": 1
      },
      "most_searched_keywords.ctr": {
          "value": 67
      },
      "most_searched_keywords.conversion": {
          "value": 23
      }
  },
  {
      "most_searched_keywords.keywords": {
          "value": "enginner7enginner8"
      },
      "most_searched_keywords.search_depth": {
          "value": 1
      },
      "most_searched_keywords.ctr": {
          "value": 67
      },
      "most_searched_keywords.conversion": {
          "value": 23
      }
  },
  {
      "most_searched_keywords.keywords": {
          "value": "null",
          "filterable_value": "\"null\""
      },
      "most_searched_keywords.search_depth": {
          "value": 1
      },
      "most_searched_keywords.ctr": {
          "value": 67
      },
      "most_searched_keywords.conversion": {
          "value": 23
      }
  },
  {
      "most_searched_keywords.keywords": {
          "value": "software"
      },
      "most_searched_keywords.search_depth": {
          "value": 1
      },
      "most_searched_keywords.ctr": {
          "value": 67
      },
      "most_searched_keywords.conversion": {
          "value": 23
      }
  },
  {
      "most_searched_keywords.keywords": {
          "value": null,
          "filterable_value": "NULL"
      },
      "most_searched_keywords.search_depth": {
          "value": null,
          "filterable_value": "NULL"
      },
      "most_searched_keywords.ctr": {
          "value": 67
      },
      "most_searched_keywords.conversion": {
          "value": 23
      }
  }
]