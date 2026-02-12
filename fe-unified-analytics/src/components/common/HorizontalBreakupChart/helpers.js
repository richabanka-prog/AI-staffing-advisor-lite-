export const parseData = (data, scale, colors) => {
  if (!data?.length) return [];

  const breakup = [];
  let prevLeft = 0;
  data.forEach((item, index) => {
    if (!!item) {
      const entry = {
        label: item.label,
        value: item.removePercentage
          ? `${Number(item.value)}`
          : `${Number(item.value)}%`,
        labelValue: item?.labelValue || (item.removePercentage
          ? `${Number(item.value)}`
          : `${Number(item.value)}%`),
        color: colors[index],
        width: `${!!scale?.[index] ? scale[index] : (isNaN(item.value) ? 100 : item.value)}%`,
        left: `${prevLeft}%`,
      };
      breakup.push(entry);
      prevLeft += isNaN(Number(item.value)) ? 0 : Number(item.value);
    } else {
      const entry = {
        width: `${scale[index]}%`,
        left: `${prevLeft}%`,
      };
      breakup.push(entry);
      prevLeft += scale[index];
    }
  });

  return breakup;
};

export const parseScale = (scale, colors) => {
  if (!scale) {
    return null;
  }

  const scales = [];
  let prevLeft = 0;
  scale?.forEach((item, index) => {
    const entry = {
      color: colors[index],
      width: `${item}%`,
      left: `${prevLeft}%`,
    };
    scales.push(entry);
    prevLeft += Number(item);
  });

  return scales;
};
