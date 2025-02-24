export const calculateArrowLeft = (value, label) => {
  if (!value || !label) return ""
  if (label.length <= 4) {
    return value <= 5 ? `calc(0px + ${value * 3}px)` : value <= 15 ? `calc(${value}%)` : (value >= 85 && value <= 95) ? `calc(50% - 4px + ${value - 85}%)` : value >= 95 ? `calc(${100 - (100 - value)}% - 2.2rem)` : "50%"
  };
  return value <= 5 ? `calc(0px + ${value * 3}px)` : value <= 15 ? `calc(${value}%)` : (value >= 85 && value <= 95) ? `calc(50% - 4px + ${value - 85}%)` : value >= 95 ? `calc(${100 - (100 - value)}% - 1.5rem)` : "50%"

}
