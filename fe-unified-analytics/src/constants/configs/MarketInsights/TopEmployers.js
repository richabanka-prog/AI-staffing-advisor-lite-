export const TOP_EMPLOYERS_CONFIG = {
  showTitle: true,
  title: "Top employers",
  columns: [
    {
      title: "Title",
      dataTargetKey: "talent_neuron_employer_ranking.employer_name",
      dataValueKey: "value",
    },
    {
      title: "# of job postings",
      dataTargetKey: "talent_neuron_employer_ranking.total_demand",
      dataValueKey: "rendered",
      // type: "number",
    },
  ],
};

export const TOP_EMPLOYERS_DATA = [
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "Internal Revenue Service"
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  },
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "H&R Block",
          "filterable_value": "\"H&R Block\""
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  },
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "Armanino LLP"
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  },
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "KPMG"
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  },
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "Vaco"
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  },
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "PricewaterhouseCoopers"
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  },
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "Ernst & Young",
          "filterable_value": "\"Ernst & Young\""
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  },
  {
      "talent_neuron_employer_ranking.employer_name": {
          "value": "EisnerAmper"
      },
      "talent_neuron_employer_ranking.total_demand": {
          "value": 5220,
          "rendered": "5,220"
      }
  }
]