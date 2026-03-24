import {
  formatNumberThousandSeparated,
  formatNumberThousandSeparatedWithoutCurrency,
  getCurrencyKey,
} from "../../../utils/helpers";

export const parseOptions = (optionsStr, config) => {
  if (!config) return [];
  const DEFAULT_OPTION = config?.filters?.[0]?.defaultOption;
  try {
    const optionsArr = JSON.parse(optionsStr);
    if (!optionsArr || !optionsArr?.length === 0) return [DEFAULT_OPTION];
    return [
      DEFAULT_OPTION,
      ...optionsArr.map((item) => ({
        display: item,
        key: item,
      })),
    ];
  } catch (e) {
    return [DEFAULT_OPTION];
  }
};

const parseDataFromSelection = (data, selection, config, targetKey, valueKey) => {
  return data.find((item) => item[config.campaignKey] === selection.key)?.[targetKey] || 0;
};

export const parseData = (data, config, selection) => {
  if (!data?.length || !config || !selection) return null;

  const currency = getCurrencyKey(data);
  const totalSpend = data.reduce((acc, item) => acc + parseFloat(item?.[config.spendKey] || 0), 0);
  const totalApplies = data.reduce(
    (acc, item) => acc + parseFloat(item?.[config.applicationsKey] || 0),
    0
  );
  const totalHires = data.reduce((acc, item) => acc + parseFloat(item?.[config.hiresKey] || 0), 0);

  const defaultOption = config?.filters?.[0]?.defaultOption;

  const spend =
    selection.key === defaultOption.key
      ? totalSpend
      : parseDataFromSelection(data, selection, config, config.spendKey);
  const applications =
    selection.key === defaultOption.key
      ? totalApplies
      : parseDataFromSelection(data, selection, config, config.applicationsKey);
  const hires =
    selection.key === defaultOption.key
      ? totalHires
      : parseDataFromSelection(data, selection, config, config.hiresKey);

  const applicationsPercent = `${formatNumberThousandSeparatedWithoutCurrency(parseInt((applications / totalApplies) * 100) || 0)}%`;
  const applicationsPercentValue = parseInt((applications / totalApplies) * 100);

  const hiresPercent = `${formatNumberThousandSeparatedWithoutCurrency(parseInt((hires / totalHires) * 100) || 0)}%`;
  const hiresPercentValue = parseInt((hires / totalHires) * 100);

  const stats = {
    spend: formatNumberThousandSeparated(spend, currency),
    applications: formatNumberThousandSeparatedWithoutCurrency(applications || 0),
    applicationsPercent,
    applicationsPercentValue,
    hires: formatNumberThousandSeparatedWithoutCurrency(hires || 0),
    hiresPercent,
    hiresPercentValue,
    isEmpty: isDataNull({
      spend,
      applications,
      hires,
    }),
  };
  return stats;
};

export const isDataNull = (data) => {
  if (!data) return true;
  return !data["spend"] && !data["applications"] && !data["hires"];
};
