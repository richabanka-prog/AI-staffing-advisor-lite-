import { searchHierarchyData } from "../../../utils/searchHelpers";

export const getSelectionText = ({ schedule, hierarchyData, product, products }) => {
  if (!schedule || !product || !products?.length) return "";
  const selection = searchHierarchyData(
    hierarchyData,
    schedule?.selection,
    products?.find((item) => item.productKey === schedule?.product)
  );
  const selectionText =
    Object.values(selection?.name || {})
      ?.filter(Boolean)
      ?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || "";
  return selectionText;
};
