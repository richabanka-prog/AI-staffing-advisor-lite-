import React, { useMemo, useState, useRef, useCallback, useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  DetailedInsightsContainer,
  Header,
  BackContainer,
  BackText,
  TitleContainer,
  IconContainer,
  TitleSubtitle,
  Title,
  Subtitle,
  TopRow,
  TopCol,
  TopLabel,
  TopValue,
  Section,
  SectionTitle,
  SectionText,
  List,
  RecommendationsSection,
  RecommendationsTitle,
  RecommendationCard,
  RecommendationIcon,
  RecommendationContent,
  RecommendationTitle,
  RecommendationText,
  TextContainer,
  SectionContent,
  Body,
  EmptyContainer,
  ImmediateFix
} from './styles';

import Icon from '../../../../components/common/Icon';
import ImpactedJobs from '../../../../widgets/PredictiveAnalytics/detailedInsights/ImpactedJobsTable';
import Overview from './Overview';

import { INSIGHT_TAG_MAP } from '../../constants';
import { buildPayload, getDetailedInsightsTableWidgetId } from './helpers';
import { useGlobalDataStore, useGlobalFiltersStore } from '../../../../stores/global';
import { GLOBAL_FILTER_KEYS, PREDICTIVE_ANALYTICS_IDENTIFIERS } from '../../../../constants/AppConstants';
import Loader from '../../../../components/common/Loader';
import Mixpanel from "../../../../services/MixPanel";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { getDashboardIdForProduct } from "../../../../utils/helpers";

const ICON_MAP = {
  "Critical": "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  "Proactive": "proactive",
}

const DetailedInsights = ({ data, onClose }) => {
  const [searchedTableText, setSearchedTableText] = useState("")
  const [shouldScrollToTable, setShouldScrollToTable] = useState(false)
  const tableRef = useRef(null);

  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const {
    dashboards,
  } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
  })));

  const {
    data: { data: { nestedDashboard: widgetList = [] } = {} } = {},
    isLoading: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({ dashboards, filters: globalFilters, productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey })
  });

  const {
    data: { data: { data: table = [] } = {} } = {},
    isLoading: isDetailedInsightsTableLoading
  } =
    useFetchWidgetData(buildPayload({
      widgetId: getDetailedInsightsTableWidgetId(widgetList),
      filters: {
        insightId: data.ID,
        orderParam: "all^_orders",
        [GLOBAL_FILTER_KEYS.ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID]: globalFilters[GLOBAL_FILTER_KEYS.SUB_ACCOUNT_ID],
        [GLOBAL_FILTER_KEYS.CLIENT_ID]: globalFilters[GLOBAL_FILTER_KEYS.CLIENT_ID],
        [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: globalFilters[GLOBAL_FILTER_KEYS.CURRENCY_RATE]
      }
    }));

  const tag = JSON.parse(data.Tags)[0]
  const clientOrderMap = JSON.parse(data["Client Order Map"])
  const costCenterOrderMap = JSON.parse(data["Cost Center Order Map"])
  const jobCategoriesAffected = JSON.parse(data["Job Categories Affeted"])
  const whatHappened = data["What Happened"]
  const whyHappened = JSON.parse(data["Why Happened"])
  const recommendations = JSON.parse(data["Recommendations"])
  const orders = JSON.parse(data["Order Ids"])
  const totalOrders = data?.["Total Orders"]

  const entityAffected = (() => {
    const entity = data.Category
    if (entity === "client") {
      return `${Object.keys(costCenterOrderMap).length} active cost centers affected`
    } else {
      return `${Object.keys(clientOrderMap).length} clients affected`
    }
  })()

  // Single handler for search text changes
  const handleSearchTableTextChange = useCallback((searchText) => {
    setSearchedTableText(searchText);
  }, []);

  useEffect(() => {
    if (shouldScrollToTable && tableRef.current) {
      tableRef.current.parentNode.scrollTo({ top: tableRef.current.offsetTop - tableRef.current.parentNode.offsetTop, behavior: "smooth" })
      setShouldScrollToTable(false);
    }
  }, [shouldScrollToTable]);

  useEffect(() => {
    try {
      const tag = JSON.parse(data.Tags)[0]
      if (!!tag) {
        Mixpanel.trackEvent("PA Insight Opened", {
          "Insight Type": tag,
        });
      }
    } catch (error) {
      console.error("Error in parsing tag", error)
    }
  }, [JSON.stringify(data)]);

  console.log({ widgetList })

  return (
    <DetailedInsightsContainer>
      <Header>
        <BackContainer onClick={onClose}>
          <Icon name="arrow-circle-left" />
          <BackText>Back to insights</BackText>
        </BackContainer>
        <TitleContainer>
          <IconContainer bgColor={INSIGHT_TAG_MAP[tag]?.bgColor}>
            <Icon name={INSIGHT_TAG_MAP[tag]?.icon || ICON_MAP[tag]} />
          </IconContainer>
          <TitleSubtitle>
            <Title>{data.Title}</Title>
            <Subtitle>{data.Description}</Subtitle>
          </TitleSubtitle>
        </TitleContainer>
      </Header>
      <Body>
        <Overview
          insight={data}
          onSearchTableTextChange={handleSearchTableTextChange}
          setShouldScrollToTable={setShouldScrollToTable} // Pass the scroll state setter
        />
        <TopRow>
          <TopCol>
            <Icon name="building" />
            <TextContainer>
              <TopLabel>
                {data.Category === "client" ? "Cost centers" : "Clients"}
              </TopLabel>
              <TopValue>{entityAffected}</TopValue>
            </TextContainer>
          </TopCol>
          <span
            style={{ width: "1px", height: "50%", background: "#E2E8F0" }}
          />
          <TopCol>
            <Icon name="building" />
            <TextContainer>
              <TopLabel>Order categories</TopLabel>
              <TopValue>
                {Object.keys(jobCategoriesAffected).length} order categories
                affected
              </TopValue>
            </TextContainer>
          </TopCol>
          <span
            style={{ width: "1px", height: "50%", background: "#E2E8F0" }}
          />
          <TopCol>
            <Icon name="CRM__hire" />
            <TextContainer>
              <TopLabel>Orders</TopLabel>
              <TopValue>
                {orders?.length} orders affected{" "}
                {totalOrders ? `(out of ${totalOrders})` : ""}
              </TopValue>
            </TextContainer>
          </TopCol>
        </TopRow>
        <Section>
          <SectionContent>
            <SectionTitle>What happened:</SectionTitle>
            <SectionText>{whatHappened}</SectionText>
          </SectionContent>
          <SectionContent>
            <SectionTitle>Why it happened:</SectionTitle>
            <SectionText>Perfect storm of factors:</SectionText>
            <List>
              {whyHappened.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </List>
          </SectionContent>
        </Section>
        <RecommendationsSection>
          <RecommendationsTitle>Recommendations</RecommendationsTitle>
          {recommendations.actions.map((rec, idx) => (
            <RecommendationCard key={idx}>
              <RecommendationIcon>
                <Icon name="ai" />
              </RecommendationIcon>
              <RecommendationContent>
                <RecommendationTitle>{rec.action}</RecommendationTitle>
                {/* <RecommendationText>{rec.text}</RecommendationText> */}
                {
                  rec.action_type === "Tangible" && (
                    <ImmediateFix>
                      <Icon name="lightning" />
                      Immediate fix
                    </ImmediateFix>
                  )
                }
              </RecommendationContent>
            </RecommendationCard>
          ))}
        </RecommendationsSection>
        <Section>
          <RecommendationsTitle>Expected outcome</RecommendationsTitle>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <RecommendationIcon>
              <Icon name="check-circle" />
            </RecommendationIcon>
            <RecommendationText>
              {recommendations.expected_outcome}
            </RecommendationText>
          </div>
        </Section>
        <div style={{ height: "100%" }} ref={tableRef}>
          {!!isDetailedInsightsTableLoading ? (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          ) : (
            <ImpactedJobs
              data={table}
              config={{}}
              searchedTableText={searchedTableText}
              setSearchedTableText={handleSearchTableTextChange}
              insight={data}
              widgetId={getDetailedInsightsTableWidgetId(widgetList)}
            />
          )}
        </div>
      </Body>
    </DetailedInsightsContainer>
  );
};

export default DetailedInsights;