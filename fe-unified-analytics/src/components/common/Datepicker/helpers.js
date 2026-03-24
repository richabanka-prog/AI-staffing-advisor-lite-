import {
  eachWeekOfInterval,
  endOfWeek,
  format,
  getWeek,
  isFuture,
  startOfYear,
  isValid as isValidDate,
} from "date-fns";

const BANNER_TEXT_LATEST = [
  "Showing the latest snapshot available as of",
  ". To analyze trends, select a different date range.",
];
const BANNER_TEXT_RANGE = [
  "Analytics is available from ",
  " to ",
  ". Select a range within this period or choose Up to latest data to see the most recent snapshot.",
];

export const getWeekOptionsForYear = (weekStartsOn) => {
  const yearStart = startOfYear(new Date());
  const yearEnd = new Date();
  const startOfWeeks = eachWeekOfInterval(
    {
      start: yearStart,
      end: yearEnd,
    },
    { weekStartsOn }
  );
  const weekRanges = startOfWeeks.reverse().map((week, index) => {
    const weekEnd = endOfWeek(week, { weekStartsOn });
    const end = isFuture(weekEnd) ? new Date() : weekEnd;
    return {
      start: week,
      end,
      display: `${format(week, "d MMM yyyy")} - ${format(end, "d MMM yyyy")}`,
      weekNumber: getWeek(week, { firstWeekContainsDate: 4 }),
      current: index === 0,
    };
  });
  return weekRanges;
};

export const getBannerText = ({ minDate, maxDate, dateOption }) => {
  if (dateOption?.key === "latest") {
    return `${BANNER_TEXT_LATEST[0]} ${isValidDate(maxDate) ? format(maxDate, "dd MMM yyyy") : ""}${BANNER_TEXT_LATEST[1]}`;
  }
  return `${BANNER_TEXT_RANGE[0]} ${isValidDate(minDate) ? format(minDate, "dd MMM yyyy") : ""}${BANNER_TEXT_RANGE[1]} ${isValidDate(maxDate) ? format(maxDate, "dd MMM yyyy") : ""}${BANNER_TEXT_RANGE[2]}`;
};
