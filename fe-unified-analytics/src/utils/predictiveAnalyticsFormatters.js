export const formatPredictiveMetrics = ({ value, column, type }) => {
  if (typeof value !== "number") return value
  if (column.toLocaleLowerCase().includes("time to fill")) {
    return `${Math.floor(value)} ${type === "compact" ? "d" : "days"}`
  }
  if (column.toLocaleLowerCase().includes("fill probability")) {
    return `${Math.floor(value * 100)}%`
  }
  if (column.toLocaleLowerCase().includes("risk score")) {
    return `${Math.floor(value * 100)}%`
  }
  if (column.toLocaleLowerCase().includes("withdrawal")) {
    return `${Math.floor(value * 100)}%`
  }
  if (column.toLocaleLowerCase().includes("health")) {
    return `${Math.floor(value * 100)}%`
  }
  return value.toLocaleString()
}