import {
   convertNegativePercentageToPositive,
   formatNumberThousandSeparatedWithoutCurrency,
 } from "../../../utils/helpers";
 
 const getDiffIcon = (value) => {
   if (!value) return "";
   const numValue = parseFloat(value.replace("%", ""))
   if (numValue > 0) {
     return "greenUp";
   }
   if (numValue < 0) {
     return "redDown";
   }
   return null;
 };
 
 const getDescription = (data, config) => {
   if (!!config.descriptionTargetKey) {
     if (!!data?.[config.descriptionTargetKey]?.[config.descriptionValueKey]) {
       return `${convertNegativePercentageToPositive(
         data?.[config.descriptionTargetKey]?.[config.descriptionValueKey]
       ) || ""
         }${config?.descriptionSuffix || ""}`
     }
     return ``
   }
   return ""
 }
 
 const parseValueType = (data, config) => {
   if (config?.type === "number") {
     return formatNumberThousandSeparatedWithoutCurrency(
       data[config?.countTargetKey]?.[config?.countValueKey]
     )
   }
   if (config?.type === "time") {
     const secondsValue = data[config?.countTargetKey]?.[config?.countValueKey]
     const date = new Date(secondsValue * 1000);
     const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
     return `${hours !== "00" ? hours + "h :" : ""}${mins}m : ${seconds}s`
   }
   return data[config?.countTargetKey]?.[config?.countValueKey]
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
   if (config?.prevCurrentTargetKey) {
     const currentData = data.find(
       (item) =>
         item[config?.prevCurrentTargetKey][config?.prevCurrentValueKey] ===
         "Current"
     );
     if (!currentData) {
       return null;
     }
   }
   const parsedData = config?.dataConfig.map((item) => ({
     title: item?.title || "",
     value: parseValueType(dataObj, item) || "N/A",
     description: getDescription(dataObj, {
       ...item,
       descriptionDefaultText: config.descriptionDefaultText,
       descriptionSuffix: config.descriptionSuffix,
     }),
     icon: item?.icon || "",
     diffIcon:
       !!config.isDiffIconRequired &&
       getDiffIcon(
         dataObj?.[item.descriptionTargetKey]?.[item?.descriptionValueKey]
       ),
   }));
   return parsedData;
 };
 