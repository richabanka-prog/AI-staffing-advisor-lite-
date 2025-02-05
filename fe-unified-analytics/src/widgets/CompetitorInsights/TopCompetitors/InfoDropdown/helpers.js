import { STRING_SEPARATOR } from "../../../../constants/AppConstants"

export const parseData = ({ data, config }) => {
  if (!data || !config) return {}

  const itemsList = JSON.parse(data?.[config?.dropdownContent?.itemsTargetKey]?.[config?.dropdownContent?.itemsValueKey] || "").filter(Boolean)
  const itemsBadge = JSON.parse(data?.[config?.dropdownContent?.itemsBadgeTargetKey]?.[config?.dropdownContent?.itemsBadgeValueKey] || "[]")
  const description = (() => {
    const descValue = itemsBadge?.length || 0
    if (!descValue) return config?.descriptionDefaultText
    return config?.descriptionText.replace(STRING_SEPARATOR, `${descValue} new `)
  })()

  return {
    value: data?.[config?.dataTargetKey]?.[config?.dataValueKey] || 0,
    description,
    dropdownContent: {
      title: data?.[config?.dropdownContent?.titleTargetKey]?.[config?.dropdownContent?.titleValueKey] || "",
      items: itemsList.map(item => ({ label: item, badge: !!itemsBadge?.includes(item) ? "New" : "" })).sort((a, b) => b.badge.localeCompare(a.badge))
    }
  }
}