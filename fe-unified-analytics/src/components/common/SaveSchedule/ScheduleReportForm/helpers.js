import { GLOBAL_FILTER_KEYS } from "../../../../constants/AppConstants";
import { REPORTS_CONFIG_MAP } from "../../../../constants/ReportsConstants";

export const MAIN_DB_NOTE_TEXT =
  "This view will be emailed as a PNG file, with all the filters applied throughout the main dashboard.";
export const REPORTS_NOTE_TEXT =
  "This view will be emailed as a CSV file, with all the filters applied throughout reports.";

export const FREQUENCY_OPTIONS = ["Daily", "Weekly", "Monthly", "Send now"];

export const DATE_RANGE_OPTIONS = [
  {
    id: "ld",
    name: "Previous day",
    value: "last day",
    frequencyOptions: [
      {
        value: "Daily",
        copyText: "You will receive previous day's report daily at ${time}.",
      },
      {
        value: "Send now",
        copyText: "The report for yesterday will be sent immediately.",
      },
    ],
  },
  {
    id: "tw",
    name: "This week",
    value: "this week",
    frequencyOptions: [
      {
        value: "Daily",
        copyText: "You will receive this week's report daily at ${time}",
      },
      {
        value: "Weekly",
        copyText: "You will receive this week's report weekly on ${day} at ${time}",
      },
      {
        value: "Send now",
        copyText: "The report for this week will be sent immediately.",
      },
    ],
  },
  {
    id: "lw",
    name: "Last week",
    value: "last week",
    frequencyOptions: [
      {
        value: "Weekly",
        copyText: "You will receive last week's report every ${day} at ${time}",
      },
      {
        value: "Send now",
        copyText: "The report for last week will be sent immediately.",
      },
    ],
  },
  {
    id: "l7d",
    name: "Last 7 days",
    value: "7 days",
    frequencyOptions: [
      {
        value: "Daily",
        copyText: "You will receive the report for the last 7 days daily at ${time}",
      },
      {
        value: "Weekly",
        copyText: "You will receive the report for the last 7 days every ${day} at ${time}",
      },
      {
        value: "Send now",
        copyText: "The report for last 7 days will be sent immediately.",
      },
    ],
  },
  {
    id: "tm",
    name: "This month",
    value: "this month",
    frequencyOptions: [
      {
        value: "Daily",
        copyText:
          "You will receive this month's report (from the 1st of the month until yesterday) daily at ${time}.",
      },
      {
        value: "Weekly",
        copyText: "You will receive this month's report, every ${day} at ${time}.",
      },
      {
        value: "Monthly",
        copyText:
          "You will receive this month's report (from the 1st to ${date}) on ${date} of every month at ${time}.",
      },
      {
        value: "Send now",
        copyText: "The report for this month will be sent immediately.",
      },
    ],
  },
  {
    id: "lm",
    name: "Last month",
    value: "last month",
    frequencyOptions: [
      {
        value: "Send now",
        copyText: "The report for last month will be sent immediately.",
      },
    ],
  },
  {
    id: "l30d",
    name: "Last 30 days",
    value: "30 days",
    frequencyOptions: [
      {
        value: "Daily",
        copyText: "You will receive the report for the last 30 days daily at ${time}",
      },
      {
        value: "Weekly",
        copyText: "You will receive the report for the last 30 days every ${day} at ${time}",
      },
      {
        value: "Monthly",
        copyText:
          "You will receive the report for the last 30 days on ${date} of every month at ${time}.",
      },
      {
        value: "Send now",
        copyText: "The report for last 30 days will be sent immediately.",
      },
    ],
  },
];

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const TIMINGS = [
  "00:00",
  "01:00",
  "02:00",
  "03:00",
  "04:00",
  "05:00",
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
  "23:00",
];

export const DATES = Array.from(
  { length: 29 },
  (_, i) => `${i !== 28 ? i + 1 : "Last day of month"}`
);

export const DESTINATION_OPTIONS = [
  {
    name: "Email",
    value: "email",
  },
];

export const DB_FORMAT_OPTIONS = [
  // {
  //   name: "PDF",
  //   value: "wysiwyg_pdf"
  // },
  // {
  //   name: "CSV",
  //   value: "csv_zip"
  // },
  {
    name: "PNG",
    value: "wysiwyg_png",
  },
];

export const REPORT_FORMAT_OPTIONS = [
  {
    name: "CSV",
    value: "csv",
  },
];

export const getCronExpressionFromState = ({ recurrence, time, day, date }) => {
  switch (recurrence.name) {
    case "Daily":
      return `0 ${time.name.split(":")[0]} * * *`;

    case "Weekly":
      return `0 ${time.name.split(":")[0]} * * ${day.name}`;

    case "Monthly":
      if (date.name === "Last day of month") {
        return `last_day_of_month`;
      }
      return `0 ${time.name.split(":")[0]} ${date.name} * *`;

    default:
      return "";
  }
};

export const getStateFromCronExpression = (cron) => {
  if (!cron) return null;
  if (cron === "last_day_of_month") {
    return {
      recurrence: { name: "Monthly", id: "Monthly" },
      time: { name: `00:00`, id: `00:00` },
      date: { name: "Last day of month", id: "Last day of month" },
      day: { name: DAYS[0], id: DAYS[0] },
    };
  }
  const [_, time, date, __, day] = cron.split(" ");
  if (date !== "*") {
    return {
      recurrence: { name: "Monthly", id: "Monthly" },
      time: { name: `${time}:00`, id: `${time}:00` },
      date: { name: date, id: date },
      day: { name: DAYS[0], id: DAYS[0] },
    };
  } else if (day !== "*") {
    return {
      recurrence: { name: "Weekly", id: "Weekly" },
      time: { name: `${time}:00`, id: `${time}:00` },
      day: { name: day, id: day },
      date: { name: DATES[0], id: DATES[0] },
    };
  } else {
    return {
      recurrence: { name: "Daily", id: "Daily" },
      time: { name: `${time}:00`, id: `${time}:00` },
      day: { name: DAYS[0], id: DAYS[0] },
      date: { name: DATES[0], id: DATES[0] },
    };
  }
};

export const getDateRangeFromSchedule = (schedule, query) => {
  const { selection } = schedule;
  if (!!selection) {
    const date = selection[GLOBAL_FILTER_KEYS.DATE];
    return DATE_RANGE_OPTIONS.find((item) => item.value === date);
  }
  return null;
};

export const formatDayName = (dayAbbreviation) => {
  // weekday should be capitalized
  const dayMap = {
    mon: "Monday",
    tue: "Tuesday",
    wed: "Wednesday",
    thu: "Thursday",
    fri: "Friday",
    sat: "Saturday",
    sun: "Sunday",
  };

  if (!dayAbbreviation) return null;
  return dayMap[dayAbbreviation.toLowerCase()] || dayAbbreviation;
};

export const formatOrdinalDate = (date) => {
  if (!date) return null;

  const num = parseInt(date);
  if (isNaN(num)) return date;

  const suffix = (num) => {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return "st";
    if (j === 2 && k !== 12) return "nd";
    if (j === 3 && k !== 13) return "rd";
    return "th";
  };

  return `${num}${suffix(num)}`;
};
