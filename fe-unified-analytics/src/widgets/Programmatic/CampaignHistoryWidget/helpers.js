import {
  addDays,
  differenceInCalendarDays,
  endOfMonth,
  format,
  isSameDay,
  startOfMonth,
  parse
} from "date-fns";

export const LEGENDS = [
  { name: "Active", type: "success" },
  { name: "Pause", type: "info" }
]

export const getActiveStatus = (data, config) => {
  if (!data?.length || !config) return "";
  const active = data.filter(item => item[config.statusTargetKey][config.statusValueKey] === "A").length
  return `${active} / ${data.length}`
}

export const getCurrentMonth = (data, config) => {
  if (!data?.length || !config) return "";

  const date = parse(data[0][config.dateTargetKey][config.dateValueKey], "yyyy-MM-dd", new Date())
  return `${format(date, "MMMM")} ${format(date, "yyyy")}`
}

const getStatus = (data, config, date) => {
  const entry = data.find(item => isSameDay(parse(item[config.dateTargetKey][config.dateValueKey], "yyyy-MM-dd", new Date()), date))
  console.log({ entry })
  if (!entry) return "";
  const status = entry[config.statusTargetKey][config.statusValueKey]
  switch (status) {
    case "A": return "active"
    case "P": return "paused"
    default: return ""
  }
}

export const parseData = (data, config) => {
  if (!data?.length || !config) return null;

  const firstDateString = data[0]?.[config?.dateTargetKey]?.[config?.dateValueKey]

  console.log("first day", parse(firstDateString, "yyyy-MM-dd", new Date()))
  const start = startOfMonth(parse(firstDateString, "yyyy-MM-dd", new Date()))
  const end = endOfMonth(parse(firstDateString, "yyyy-MM-dd", new Date()))
  const difference = differenceInCalendarDays(end, start)
  console.log({ start, end, difference })

  const calendar = Array.from({ length: difference + 1 }).map((_, index) => {
    const day = addDays(start, index)
    return {

      day: format(day, "EEEEEE"),
      date: format(day, "d"),
      type: getStatus(data, config, day)
    }
  });
  return calendar
};
