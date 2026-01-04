import { parseSecondsForLabel } from "../../../utils/dateHelpers";
import {
   convertNegativePercentageToPositive,
   formatNumberThousandSeparatedWithoutCurrency,
 } from "../../../utils/helpers";
 
 const getDiffIcon = (value) => {
   if (!value) return "";
   if (value > 0) {
     return "greenUp";
   }
   if (value < 0) {
     return "redDown";
   }
   return null;
 };
 
 const getDescription = (data, item) => {
   if (!!item?.descriptionKey) {
     if (!!data?.[item?.descriptionKey]) {
       let diffValue = data?.[item?.descriptionKey];
       if (item?.diffType === "percentage") {
         diffValue = `${(formatNumberThousandSeparatedWithoutCurrency(diffValue*100))}%`;
       }
       if (item?.diffType === "number") {
         diffValue = `${formatNumberThousandSeparatedWithoutCurrency(diffValue, "standard", 0, 0)}`;
       }
       return `${convertNegativePercentageToPositive(diffValue) || ""}${item?.descriptionSuffix || ""}`;
     }
     return "";
   }
   return "";
 }; 
 const parseValueType = (data, item, config) => {
   if (item?.type === "number") {
     return formatNumberThousandSeparatedWithoutCurrency(
       data[item?.valueKey]
     )
   }
   if (item?.type === "seconds") {
     return parseSecondsForLabel(data[item?.valueKey], config?.secondsDecimalPlaces || 0)
   }
   if (item?.type === "time") {
     const secondsValue = data[item?.valueKey]
     const date = new Date(secondsValue * 1000);
     const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
     return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
   }
   if (item?.type === "percentage") {
     return `${(formatNumberThousandSeparatedWithoutCurrency(data[item?.valueKey]*100))}%`;
   }
   return data[item?.valueKey]
 }
 
 export const parseData = (data, config) => {
   if (!data?.length || !config) return null;
   let dataObj = null;
   if (!!config?.singleRecord) {
     dataObj = config.recordPosition === "first" ? data?.[0] : data?.at(-1);
   }
   else {
     dataObj = data?.at(-1);
   }
   if (!dataObj) {
     return null;
   }
   if (config?.prevCurrentKey) {
     const currentData = data.find(
       (item) =>
         item[config?.prevCurrentKey] ===
         "Current"
     );
     if (!currentData) {
       return null;
     }
   }
  const parsedData = config?.dataConfig.map((item) => {
    const baseValue = parseValueType(dataObj, item, config) || "N/A";
    const maxValueSuffix = item?.maxValue && baseValue !== "N/A" ? `/${item.maxValue}` : "";
    const additionalInfo = item?.additionalInfoKey && baseValue !== "N/A"
      ? ` (${formatNumberThousandSeparatedWithoutCurrency(dataObj?.[item?.additionalInfoKey], "standard", 0, 0)} ${item?.additionalInfoKey.toLowerCase()})`
      : "";
    
    return {
      title: item?.title || "",
      value: baseValue + maxValueSuffix,
      additionalInfo: additionalInfo,
      description: getDescription(dataObj, {
        ...item,
        descriptionDefaultText: config.descriptionDefaultText,
        descriptionSuffix: config.descriptionSuffix,
      }),
      icon: item?.icon || "",
      diffIcon:
        !!config.isDiffIconRequired &&
        getDiffIcon(
          dataObj?.[item?.descriptionKey]
        ),
      infoText: item?.infoText || "",
    };
  });
   return parsedData;
 };
 