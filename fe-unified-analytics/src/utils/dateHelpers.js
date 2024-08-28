import { parse } from "date-fns";

export const formatDate = (date, type) => {
  const month =
    date.getMonth() + 1 <= 9 ? `0${date.getMonth() + 1}` : date.getMonth() + 1;
  const day = date.getDate() <= 9 ? `0${date.getDate()}` : date.getDate();
  return `${date.getFullYear()}-${month}-${day} ${type === "start" ? "00:00:00" : "23:59:59"
    }`;
};

export const parseDateToCurrentTimezone = (
  dateString,
  dateFormat = "yyyy-MM-dd"
) => {
  const date = parse(dateString, dateFormat, new Date());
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
