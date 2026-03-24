export const calculateArrowLeft = (value, label) => {
  if (!value || !label) return "";
  if (value <= 15) return `${value}%`;
  if (value >= 85) return `calc(${100 - (100 - value)}% - 26px)`;
  return "50%";
};
