export const parseBreakupData = (data, config) => {
  return [
    {
      "label": "Male Candidates",
      "value": 75
    },
    {
      "label": "Female Candidates",
      "value": 25
    }
  ]
}

export const constructChart = (data, config) => {
  return {
    "chart": {
      "type": "spline",
      "height": 100
    },
    "credits": {
      "enabled": false
    },
    "title": {
      "text": ""
    },
    "yAxis": {
      "title": {
        "enabled": false
      },
      "visible": false,
      "labels": {
        "enabled": false
      }
    },
    "xAxis": [
      {
        "type": "datetime",
        "tickLength": 0.8,
        "labels": {},
        "index": 0,
        "isX": true
      }
    ],
    "tooltip": {
      "useHTML": true,
      "backgroundColor": "rgba(31, 31, 31, 0.9)"
    },
    "legend": {
      "enabled": false
    },
    "plotOptions": {
      "spline": {
        "marker": {
          "enabled": false
        }
      },
      "series": {
        "label": {
          "enabled": false
        }
      }
    },
    "series": [
      {
        "name": "Conversion percentage",
        "data": [
          {
            "y": 8,
            "x": 1717200000000
          },
          {
            "y": 8,
            "x": 1717286400000
          },
          {
            "y": 6,
            "x": 1717372800000
          },
          {
            "y": 8,
            "x": 1717459200000
          },
          {
            "y": 5,
            "x": 1717545600000
          },
          {
            "y": 5,
            "x": 1717632000000
          },
          {
            "y": 5,
            "x": 1717718400000
          },
          {
            "y": 5,
            "x": 1717804800000
          },
          {
            "y": 3,
            "x": 1717891200000
          },
          {
            "y": 5,
            "x": 1717977600000
          },
          {
            "y": 5,
            "x": 1718064000000
          },
          {
            "y": 5,
            "x": 1718150400000
          }
        ],
        "color": {
          "linearGradient": {
            "x1": 0,
            "x2": 0,
            "y1": 0,
            "y2": 1
          },
          "stops": [
            [
              0,
              "#89CB8C"
            ],
            [
              1,
              "#F57850"
            ]
          ]
        }
      }
    ]
  }
}