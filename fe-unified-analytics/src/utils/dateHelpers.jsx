import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { addDays, addWeeks, endOfWeek, format, getWeek, parse, startOfWeek } from "date-fns";
import WeeklyAxisLabel from "../components/common/WeeklyAxisLabel";

export const formatDate = (date, type) => {
  const month = date.getMonth() + 1 <= 9 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  const day = date.getDate() <= 9 ? `0${date.getDate()}` : date.getDate();
  return `${date.getFullYear()}-${month}-${day} ${type === "start" ? "00:00:00" : "23:59:59"}`;
};

export const parseDateToCurrentTimezone = (dateString, dateFormat = "yyyy-MM-dd") => {
  const date = parse(String(dateString), dateFormat, new Date());
  return date;
};

export const formatDateForWidget = (timestamp) => {
  const date = parseDateToCurrentTimezone(timestamp, "T");
  const day = date.getUTCDate();
  const month = date.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  });
  const year = date.getUTCFullYear();
  return `${day} ${month}, ${year}`;
};

export const formatDateWithTimeFilter = ({
  value,
  timeFilter,
  dateFormat = "T",
  returnType = "string",
  weekStartDay = 1,
}) => {
  if (!value) return "";
  let formatted = "";

  const date = parseDateToCurrentTimezone(value, dateFormat);
  const day = date.getUTCDate();
  const month = date.toLocaleString("default", {
    month: "short",
    timeZone: "UTC",
  });
  const year = date.getUTCFullYear();
  formatted = `${day} ${month}, ${year}`;
  if (!timeFilter) {
    return formatted;
  }
  switch (timeFilter.display) {
    case "Daily":
      return formatted;
    case "Weekly": {
      const weekNo = `Week ${getWeek(date)}`;
      const weekRange = `${format(startOfWeek(date, { weekStartsOn: weekStartDay }), "d MMM")} - ${format(endOfWeek(date, { weekStartsOn: weekStartDay }), "d MMM")}`;
      if (returnType === "string") return `${weekNo} (${weekRange})`;
      return renderToStaticMarkup(<WeeklyAxisLabel weekNo={weekNo} range={weekRange} />);
    }
    case "Monthly":
      return date.toLocaleString("default", {
        month: "short",
        timeZone: "UTC",
      });
  }
};

export const parseSeconds = (secondsValue) => {
  if (secondsValue === null || secondsValue === undefined) return "-";
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  const h = parseInt(hours, 10);
  const m = parseInt(mins, 10);
  const s = parseInt(seconds, 10);
  return `${h > 0 ? h + "h " : ""}${m > 0 ? m + "m " : ""}${s}s`;
};

export const parseSecondsForLabel = (secondsValue, decimalPlaces = 0) => {
  if (secondsValue <= 60) return `${parseFloat(secondsValue).toFixed(decimalPlaces)}s`;
  return parseSeconds(secondsValue);
};

export const parseMinutesForLabel = (minutesValue) => {
  if (minutesValue <= 60) return `${parseSecondsForLabel(minutesValue * 60)}`;
  return `${parseInt(minutesValue / 60)}h ${parseInt(minutesValue % 60)}m`;
};

export const parseDaysForLabel = (daysValue) => {
  if (daysValue === null || daysValue === undefined) return "-";

  const days = parseFloat(daysValue);

  if (days < 1) {
    const hours = Math.round(days * 24);
    return hours === 1 ? `${hours} hour` : `${hours} hours`;
  }

  const wholeDays = Math.floor(days);
  const remainingHours = Math.round((days - wholeDays) * 24);

  if (remainingHours === 0) {
    return wholeDays === 1 ? `${wholeDays} day` : `${wholeDays} days`;
  }
  const daysLabel = wholeDays === 1 ? `${wholeDays} day` : `${wholeDays} days`;
  const hoursLabel = remainingHours === 1 ? `${remainingHours} hour` : `${remainingHours} hours`;

  return `${daysLabel} ${hoursLabel}`;
};
