import { STRING_SEPARATOR } from "../../../../constants/AppConstants";

export const parseData = ({ data, config }) => {
  if (!data || !config) return {};

  const itemsList = JSON.parse(data?.[config?.dropdownContent?.itemsKey] || "[]").filter(Boolean);
  const itemsBadge = JSON.parse(data?.[config?.dropdownContent?.itemsBadgeKey] || "[]");
  const description = (() => {
    const descValue = itemsBadge?.length || 0;
    if (!descValue) return config?.descriptionDefaultText;
    return config?.descriptionText.replace(STRING_SEPARATOR, `${descValue} new `);
  })();

  return {
    value: data?.[config?.key] || 0,
    description,
    dropdownContent: {
      title: data?.[config?.dropdownContent?.titleKey] || "",
      items: itemsList
        .map((item) => ({ label: item, badge: !!itemsBadge?.includes(item) ? "New" : "" }))
        .sort((a, b) => b.badge.localeCompare(a.badge)),
    },
  };
};
