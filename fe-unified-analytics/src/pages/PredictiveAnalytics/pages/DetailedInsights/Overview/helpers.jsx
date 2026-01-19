import {
  Section,
  SectionHeader,
  SectionBody,
  Subtitle,
} from "./styles"

import Title from "../../../../../components/common/Title"
import ClickableProgressBarList from "../../../../../widgets/PredicticeAnalytics/detailedInsights/ClickableProgressBarList"

import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants"
import {
  QUICK_WINS_CONFIG_MAP,
  RISK_CONFIG_MAP,
  WITHDRAWAL_CONFIG_MAP,
  FUNNEL_BOTTLENECK_CONFIG_MAP,
  RECRUITER_OVERLOAD_CONFIG_MAP,
  TIMELINE_CONFIG_MAP
} from "./apiBuilders"

export const WIDGETS_CONFIG_MAP = {
  "Quick Win": QUICK_WINS_CONFIG_MAP,
  "Risk": RISK_CONFIG_MAP,
  "Withdrawal": WITHDRAWAL_CONFIG_MAP,
  "Funnel Bottleneck": FUNNEL_BOTTLENECK_CONFIG_MAP,
  "Recruiter Overload": RECRUITER_OVERLOAD_CONFIG_MAP,
  "Timeline": TIMELINE_CONFIG_MAP
}


export const getOverviewWidget = ({ dashboards, insight }) => {
  const tag = JSON.parse(insight.Tags)?.[0]
  const detailedInsightsDashboards = dashboards.predictiveAnalytics?.nestedDashboard
  const detailedInsightsWidget = detailedInsightsDashboards?.find(dashboard => dashboard.widgetId.startsWith(WIDGETS_CONFIG_MAP[tag].identifierKey))
  return {
    ...detailedInsightsWidget,
    ...WIDGETS_CONFIG_MAP[tag],
    config: WIDGETS_CONFIG_MAP[tag]?.config || WIDGETS_CONFIG_MAP[tag].getConfig(insight)
  }
}

export const getTimelineWidget = ({ dashboards }) => {
  const detailedInsightsDashboards = dashboards.predictiveAnalytics?.nestedDashboard
  const timelineWidget = detailedInsightsDashboards?.find(dashboard => dashboard.widgetId.startsWith(WIDGETS_CONFIG_MAP["Timeline"].identifierKey))
  return {
    ...timelineWidget,
    ...WIDGETS_CONFIG_MAP["Timeline"],
    config: WIDGETS_CONFIG_MAP["Timeline"]?.config
  }
}

export const buildPayload = ({
  filters,
  widgetId
}) => {
  const queryKey = [widgetId, filters]
  const payload = { filters }
  return {
    queryKey,
    payload,
    apiIdentifier: widgetId,
    enabled: !!filters?.insightId && !!filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID]
  }
}

export const constructEntityProgressBarList = ({ insight }) => {
  if (!insight) return []
  const key = insight?.Category === "client" ? "Cost Center Order Map" : "Client Order Map"
  const entities = JSON.parse(insight[key])
  const total = Object.values(entities).reduce((acc, curr) => acc + curr, 0)

  const progressBarList = Object.keys(entities).map(entity => ({
    name: entity.toLocaleLowerCase(),
    value: (entities[entity] / total) * 100,
    displayValue: entities[entity],
    color: "#649EF5"
  }))

  return progressBarList.sort((a, b) => b.value - a.value)
}

export const constructCategoriesProgressBarList = ({ insight }) => {
  if (!insight) return []
  const categories = JSON.parse(insight["Job Categories Affeted"])
  const total = Object.values(categories).reduce((acc, curr) => acc + curr, 0)

  const progressBarList = Object.keys(categories).map(category => ({
    name: category,
    value: (categories[category] / total) * 100,
    displayValue: categories[category],
    color: "#649EF5"
  }))

  return progressBarList.sort((a, b) => b.value - a.value)
}

export const constructSections = ({ insight, onSearchTableTextChange, setShouldScrollToTable }) => {
  if (!insight) return []
  const tag = JSON.parse(insight.Tags)?.[0]
  const category = insight?.Category
  const entity = category === "client" ? "cost centers" : "clients"
  const entityHeader = `${tag} orders by ${entity}`
  const entitySubheader = `Click on a ${entity} to see its orders details below`
  const jobCategoriesProgressList = constructCategoriesProgressBarList({ insight })
  const categorySection = (
    <Section>
      <SectionHeader>
        <Title text={`${tag} orders by categories`} />
        <Subtitle>Click on a category to see its orders details below</Subtitle>
      </SectionHeader>
      <SectionBody length={jobCategoriesProgressList.length}>
        <ClickableProgressBarList
          data={jobCategoriesProgressList}
          onSearchTableTextChange={onSearchTableTextChange}
          setShouldScrollToTable={setShouldScrollToTable}
        />
      </SectionBody>
    </Section>
  )
  switch (tag) {
    default: {
      const entityProgressBarList = constructEntityProgressBarList({ insight })
      const entitySection = (
        <Section>
          <SectionHeader>
            <Title text={entityHeader} />
            <Subtitle>{entitySubheader}</Subtitle>
          </SectionHeader>
          <SectionBody length={entityProgressBarList.length}>
            <ClickableProgressBarList
              data={entityProgressBarList}
              onSearchTableTextChange={onSearchTableTextChange}
              setShouldScrollToTable={setShouldScrollToTable}
            />
          </SectionBody>
        </Section>
      )
      return [
        entitySection,
        categorySection,
      ]
    }

  }
}