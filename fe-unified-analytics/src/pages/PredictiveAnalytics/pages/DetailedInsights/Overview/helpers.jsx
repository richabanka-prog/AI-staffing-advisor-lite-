import {
  Section,
  SectionHeader,
  SectionBody,
} from "./styles"

import Title from "../../../../../components/common/Title"
import ProgressBarList from "../../../../../components/common/ProgressBarList"

import { LOOKER_FILTER_KEYS } from "../../../../../constants/AppConstants"
import {
  QUICK_WINS_CONFIG_MAP,
  RISK_CONFIG_MAP,
  WITHDRAWAL_CONFIG_MAP,
  FUNNEL_BOTTLENECK_CONFIG_MAP,
  RECRUITER_OVERLOAD_CONFIG_MAP
} from "./apiBuilders"
import RecruiterOverloadEntityDistributionChartWidget from "../../../../../widgets/PredicticeAnalytics/detailedInsights/RecruiterOverloadEntityDistribution"

export const CONFIG = {
  "showTitle": true,
  "title": "Client order performance",
  labelKey: "Job Title",
  timeToFillKey: "Average Time to Fill(in days)",
  fillProbabilityKey: "Fill Probability",
  riskScoreKey: "Risk Score",
  entityAvgTimeToFillKey: "Entity Average Time to Fill(in days)",
  entityFillProbabilityKey: "Entity Fill Probability",
}

export const WIDGETS_CONFIG_MAP = {
  "Quick Win": QUICK_WINS_CONFIG_MAP,
  "Risk": RISK_CONFIG_MAP,
  "Withdrawal": WITHDRAWAL_CONFIG_MAP,
  "Funnel Bottleneck": FUNNEL_BOTTLENECK_CONFIG_MAP,
  "Recruiter Overload": RECRUITER_OVERLOAD_CONFIG_MAP,
}


export const getOverviewWidget = ({ dashboards, insight }) => {
  const tag = JSON.parse(insight.Tags)?.[0]
  const detailedInsightsDashboards = dashboards.predictiveAnalytics.nestedDashboard
  const detailedInsightsWidget = detailedInsightsDashboards.find(dashboard => dashboard.widgetId.startsWith(WIDGETS_CONFIG_MAP[tag].identifierKey))
  return {
    ...detailedInsightsWidget,
    ...WIDGETS_CONFIG_MAP[tag],
    config: WIDGETS_CONFIG_MAP[tag]?.config || WIDGETS_CONFIG_MAP[tag].getConfig(insight)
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
    enabled: !!filters?.entityId && !!filters?.[LOOKER_FILTER_KEYS.ACCOUNT_ID]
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

export const constructSections = ({ insight }) => {
  if (!insight) return []
  const tag = JSON.parse(insight.Tags)?.[0]
  const category = insight?.Category
  const entity = category === "client" ? "cost centers" : "clients"
  const entityHeader = `${tag} orders by ${entity}`
  const jobCategoriesProgressList = constructCategoriesProgressBarList({ insight })
  const categorySection = (
    <Section>
      <SectionHeader>
        <Title text={`${tag} orders by categories`} />
      </SectionHeader>
      <SectionBody length={jobCategoriesProgressList.length}>
        <ProgressBarList data={jobCategoriesProgressList} />
      </SectionBody>
    </Section>
  )
  switch (tag) {
    // case "Recruiter Overload": {
    //   const entityProgressBarList = constructEntityProgressBarList({ insight })
    //   return [
    //     // <RecruiterOverloadEntityDistributionChartWidget data={insight} config={{ title: `Overloaded open orders across ${entity}` }} />,

    //     categorySection
    //   ]
    // }
    default: {
      const entityProgressBarList = constructEntityProgressBarList({ insight })
      console.log({ entityProgressBarList, jobCategoriesProgressList })
      const entitySection = (
        <Section>
          <SectionHeader>
            <Title text={entityHeader} />
          </SectionHeader>
          <SectionBody length={entityProgressBarList.length}>
            <ProgressBarList data={entityProgressBarList} />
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