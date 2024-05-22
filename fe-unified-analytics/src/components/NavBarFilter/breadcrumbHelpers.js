import { CAREER_SITE_IDENTIFIERS, CRM_IDENTIFIERS, LOOKER_FILTER_KEYS, PROGRAMMATIC_IDENTIFIERS, UNIFIED_VIEW_IDENTIFIERS } from "../../constants/AppConstants"
import { searchHierarchyData } from "../../utils/searchHelpers"

export const getSelectionTextBreadcrumbWeb = (hierarchyData, filters, product) => {
  const text = {
    selectionText: "",
    selectionBreadcrumb: ""
  }
  if (!product?.productKey || !hierarchyData) return text

  const selection = searchHierarchyData(hierarchyData, filters, product)
  text.selectionText = Object.values(selection?.name || {})?.filter(Boolean)?.join("\xa0\xa0\xa0\xa0>\xa0\xa0\xa0\xa0") || ""
  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
      text.selectionBreadcrumb = selection?.name[LOOKER_FILTER_KEYS.AGENCY_ID] || "All instances"
      break
    case CAREER_SITE_IDENTIFIERS.productKey:
      text.selectionBreadcrumb = selection?.name[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "All accounts"
      break
    case CRM_IDENTIFIERS.productKey:
      text.selectionBreadcrumb = selection?.name[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "All accounts"
      break
    case UNIFIED_VIEW_IDENTIFIERS.productKey:
      text.selectionBreadcrumb = selection?.name[LOOKER_FILTER_KEYS.ACCOUNT_ID] || "All accounts"
      break
    default:
      return text
  }

  return text
}

const getProgrammaticBreadcrumbText = ({
  selection,
  filters,
  selectedAgencyOption,
  currentEntity,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
}) => {
  if (!selection) return ""

  const crumbs = [selectedAgencyOption?.value || ""]
  if (selection[LOOKER_FILTER_KEYS.CLIENT_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.CLIENT_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.CLIENT_ID) {
    crumbs.push(clientOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.CLIENT_ID])?.value || "")
  }

  if (selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.CAMPAIGN_ID) {
    crumbs.push(campaignOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.CAMPAIGN_ID])?.value || "")
  }

  if (selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.JOB_GROUP_ID) {
    crumbs.push(jobGroupOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.JOB_GROUP_ID])?.value || "")
  }

  return crumbs.filter(Boolean).join(" / ")
}

const getCareerSiteBreadcrumbText = ({
  selection,
  filters,
  selectedAccountOption,
  currentEntity,
  subAccountOptions,
  siteOptions,
}) => {
  if (!selection) return ""

  const crumbs = [selectedAccountOption?.value || ""]
  if (selection[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID) {
    crumbs.push(subAccountOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.SUB_ACCOUNT_ID])?.value || "")
  }

  if (selection[LOOKER_FILTER_KEYS.SITE_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.SITE_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.SITE_ID) {
    crumbs.push(siteOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.SITE_ID])?.value || "")
  }

  return crumbs.filter(Boolean).join(" / ")
}

const getCRMBreadcrumbText = ({
  selection,
  filters,
  selectedAgencyOption,
  currentEntity,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
}) => {
  if (!selection) return ""

  const crumbs = [selectedAgencyOption?.value || ""]
  if (selection[LOOKER_FILTER_KEYS.CLIENT_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.CLIENT_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.CLIENT_ID) {
    crumbs.push(clientOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.CLIENT_ID])?.value || "")
  }

  if (selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.CAMPAIGN_ID) {
    crumbs.push(campaignOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.CAMPAIGN_ID])?.value || "")
  }

  if (selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.JOB_GROUP_ID) {
    crumbs.push(jobGroupOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.JOB_GROUP_ID])?.value || "")
  }

  return crumbs.filter(Boolean).join(" / ")
}

const getUnifiedViewBreadcrumbText = ({
  selection,
  filters,
  selectedAgencyOption,
  currentEntity,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
}) => {
  if (!selection) return ""

  const crumbs = [selectedAgencyOption?.value || ""]
  if (selection[LOOKER_FILTER_KEYS.CLIENT_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.CLIENT_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.CLIENT_ID) {
    crumbs.push(clientOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.CLIENT_ID])?.value || "")
  }

  if (selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.CAMPAIGN_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.CAMPAIGN_ID) {
    crumbs.push(campaignOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.CAMPAIGN_ID])?.value || "")
  }

  if (selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID]) {
    crumbs.push(selection[LOOKER_FILTER_KEYS.JOB_GROUP_ID])
  } else if (currentEntity === LOOKER_FILTER_KEYS.JOB_GROUP_ID) {
    crumbs.push(jobGroupOptions?.find(item => item.id === filters[LOOKER_FILTER_KEYS.JOB_GROUP_ID])?.value || "")
  }

  return crumbs.filter(Boolean).join(" / ")
}

const getBreadCrumbText = ({
  product,
  filters,
  selection,
  selectedAgencyOption,
  selectedAccountOption,
  currentEntity,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
  accountOptions,
  subAccountOptions,
  siteOptions
}) => {
  if (!selection) return ""

  switch (product.productKey) {
    case PROGRAMMATIC_IDENTIFIERS.productKey:
      return getProgrammaticBreadcrumbText({
        selection,
        filters,
        selectedAgencyOption,
        currentEntity,
        clientOptions,
        campaignOptions,
        jobGroupOptions,
      })
    case CAREER_SITE_IDENTIFIERS.productKey:
      return getCareerSiteBreadcrumbText({
        selection,
        filters,
        selectedAccountOption,
        currentEntity,
        accountOptions,
        subAccountOptions,
        siteOptions
      })
    case CRM_IDENTIFIERS.productKey:
      return getCRMBreadcrumbText({
        selection,
        filters,
        selectedAgencyOption,
        currentEntity,
        accountOptions,
        subAccountOptions,
        siteOptions
      })
    case UNIFIED_VIEW_IDENTIFIERS.productKey:
      return getUnifiedViewBreadcrumbText({
        selection,
        filters,
        selectedAgencyOption,
        currentEntity,
        accountOptions,
        subAccountOptions,
        siteOptions
      })
    default:
      return ""
  }
};

export const getSelectionTextBreadcrumbMobile = ({
  hierarchyData,
  filters,
  product,
  selectedAgencyOption,
  selectedAccountOption,
  currentEntity,
  clientOptions,
  campaignOptions,
  jobGroupOptions,
  accountOptions,
  subAccountOptions,
  siteOptions
}) => {
  if (!product?.productKey) return ""

  const selection = searchHierarchyData(hierarchyData, filters, product)
  const text = getBreadCrumbText({
    selection: selection?.name,
    filters,
    product,
    selectedAgencyOption,
    selectedAccountOption,
    currentEntity,
    clientOptions,
    campaignOptions,
    jobGroupOptions,
    accountOptions,
    subAccountOptions,
    siteOptions
  })
  return text
}