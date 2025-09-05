import { useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  SettingsContainer,
  Header,
  TitleContainer,
  Title,
  Subtitle,
  BackContainer,
  BackText,
  Nav,
  NavItem,
  Body,
  Content,
  Section,
  Line,
  Footer,
  FooterText,
  ButtonsContainer
} from "./styles";

import Icon from "../../../../components/common/Icon";
import Button from "../../../../components/common/Button"
import Accordian from "../../../../components/common/Accordian";
import RiskInsights from "./components/RiskInsights";
import WithdrawalInsights from "./components/WithdrawalInsights";
import RecruiterOverloadInsights from "./components/RecruiterOverloadInsights";
import QuickWinInsights from "./components/QuickWinInsights";
import Thresholds from "./components/Thresholds";
import TopEntity from "./components/TopEntity";

import { useGlobalFiltersStore } from "../../../../stores/global";
import { useFetchPredictiveAnalyticsClientSettings, useFetchPredictiveAnalyticsSuggestions, useUpdatePredictiveAnalyticsSettings } from "../../../../api/predictiveAnalytics";
import { LOOKER_FILTER_KEYS } from "../../../../constants/AppConstants";
import { FILL_PROBABILITY_LABEL_MAP, HEALTH_ICON_MAP, RISK_LABEL_MAP } from "../../constants";
import { buildSuggestionsPayload } from "../Analytics/helpers";
import { SETTINGS_NAV_ITEMS } from "./helpers";

const Settings = ({
  onClose,
}) => {
  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [settingsObj, setSettings] = useState({
    clients: [],
    costCenters: [],
    riskScore: {},
    fillProbability: {},
    healthStatus: {},
    quickWinsInsights: {},
    riskInsights: {},
    withdrawalInsights: {},
    recruiterOverloadInsights: {}
  })
  const [selectedNav, setSelectedNav] = useState(SETTINGS_NAV_ITEMS[0]);
  const [error, setError] = useState(null)
  const clientsRef = useRef(null);
  const costCentersRef = useRef(null);
  const thresholdsRef = useRef(null);
  const insightsRef = useRef(null);

  const {
    data: { data: settings = {} } = {},
    isLoading: isSettingsLoading
  } = useFetchPredictiveAnalyticsClientSettings(
    {
      [LOOKER_FILTER_KEYS.CLIENT_ID]: globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID],
    }
  );

  const {
    data: { data: suggestions = [] } = {},
    isLoading: isSuggestionsLoading
  } =
    useFetchPredictiveAnalyticsSuggestions(buildSuggestionsPayload({ filters: globalFilters }));

  const { mutateAsync: updateSettings, isLoading: isUpdateSettingsLoading } =
    useUpdatePredictiveAnalyticsSettings();

  const handleNavClick = (item) => {
    setSelectedNav(item);
    switch (item.title) {
      case "Clients": {
        clientsRef.current.parentNode.scrollTo({ top: clientsRef.current.offsetTop - clientsRef.current.parentNode.offsetTop, behavior: "smooth" })
        break;
      }
      case "Cost centers": {
        costCentersRef.current.parentNode.scrollTo({ top: costCentersRef.current.offsetTop - costCentersRef.current.parentNode.offsetTop, behavior: "smooth" })
        break;
      }
      case "Thresholds": {
        thresholdsRef.current.parentNode.scrollTo({ top: thresholdsRef.current.offsetTop - thresholdsRef.current.parentNode.offsetTop, behavior: "smooth" })
        break;
      }
      case "Insights": {
        insightsRef.current.parentNode.scrollTo({ top: insightsRef.current.offsetTop - insightsRef.current.parentNode.offsetTop, behavior: "smooth" })
        break;
      }
      default:
        setSelectedNav(item);
        break;
    }
  }

  const handleSubmit = async () => {
    await updateSettings({
      payload: settingsObj,
      params: {
        [LOOKER_FILTER_KEYS.CLIENT_ID]: globalFilters?.[LOOKER_FILTER_KEYS.CLIENT_ID]
      }
    })
  }

  useEffect(() => {
    setSettings(settings)
  }, [JSON.stringify(settings), setSettings])

  const hasSettingsChanged = JSON.stringify(settings) !== JSON.stringify(settingsObj)

  return (
    <SettingsContainer>
      <Header>
        <BackContainer onClick={onClose}>
          <Icon name="arrow-circle-left" />
          <BackText>Home</BackText>
        </BackContainer>
        <TitleContainer>
          <Title>Settings</Title>
          <Subtitle>Configure scoring thresholds and analytics parameters.</Subtitle>
        </TitleContainer>
      </Header>
      <Body>
        <Nav>
          {
            SETTINGS_NAV_ITEMS.map((item) => (
              <NavItem
                key={item.title}
                selected={selectedNav.title === item.title}
                onClick={() => handleNavClick(item)}
              >
                <Icon name={selectedNav.title === item.title ? item.activeIcon : item.icon} />
                {item.title}
              </NavItem>
            ))
          }
        </Nav>
        <Content>
          <Section ref={clientsRef}>
            Clients and cost centers<Line />
          </Section>
          <Accordian
            title="Top Clients configuration"
            icon="demand"
            subtitle="Set the number of top clients to show and optionally override with manual selection"
          >
            <TopEntity
              type="client"
              value={settingsObj?.clients}
              suggestions={suggestions}
              onChange={(clients) => {
                setSettings(set => ({ ...set, clients }))
              }}
            />
          </Accordian>
          <Accordian
            title="Top Cost center configuration"
            icon="building-filled"
            subtitle="Set the number of top cost centers to show and optionally override with manual selection"
          >
            <TopEntity
              type="cost center"
              value={settingsObj?.costCenters}
              suggestions={suggestions}
              onChange={(costCenters) => {
                setSettings(set => ({ ...set, costCenters }))
              }}
            />
          </Accordian>
          <Section ref={thresholdsRef}>
            Thresholds<Line />
          </Section>
          <Accordian
            title="Risk Score Thresholds"
            icon="warning"
            subtitle="Configure the value ranges for each risk score band (0.0 - 1.0 scale)"
          >
            <Thresholds
              scale={RISK_LABEL_MAP}
              value={settingsObj?.riskScore}
              onChange={(riskScore) => {
                setSettings(set => ({ ...set, riskScore }))
              }}
              onError={setError}
            />
          </Accordian>
          <Accordian
            title="Fill probability Thresholds"
            icon="target"
            subtitle="Configure the value ranges for each fill probability band (0.0 - 1.0 scale)"
          >
            <Thresholds
              scale={FILL_PROBABILITY_LABEL_MAP}
              value={settingsObj?.fillProbability}
              onChange={(fillProbability) => {
                setSettings(set => ({ ...set, fillProbability }))
              }}
              onError={setError}
            />
          </Accordian>
          {/* <Accordian
            title="Health status Thresholds"
            icon="chart-in-box"
            subtitle="Configure score breakpoints for each health status(0.0 to 1.0)"
          >
            <Thresholds
              scale={HEALTH_ICON_MAP}
              value={settingsObj?.healthStatus}
              onChange={(healthStatus) => {
                setSettings(set => ({ ...set, healthStatus }))
              }}
              onError={setError}
            />
          </Accordian> */}
          <Section ref={insightsRef}>
            Insights<Line />
          </Section>
          <Accordian
            title="Quick win insights"
            icon="win"
            subtitle="Configure thresholds for identifying quick wins."
          >
            <QuickWinInsights
              value={settingsObj?.quickWinsInsights}
              onChange={(quickWinsInsights) => {
                setSettings(set => ({ ...set, quickWinsInsights }))
              }} />
          </Accordian>
          <Accordian
            title="Risk insights"
            icon="warning"
            subtitle="Define thresholds for identifying high-risk order portfolios."
          >
            <RiskInsights
              value={settingsObj?.riskInsights}
              onChange={(riskInsights) => {
                setSettings(set => ({ ...set, riskInsights }))
              }}
            />
          </Accordian>
          <Accordian
            title="Withdrawal insights"
            icon="withdraw"
            subtitle="Set the threshold for detecting significant order withdrawal rates."
          >
            <WithdrawalInsights
              value={settingsObj?.withdrawalInsights}
              onChange={(withdrawalInsights) => {
                setSettings(set => ({ ...set, withdrawalInsights }))
              }}
            />
          </Accordian>
          <Accordian
            title="Recruiter overload insights"
            icon="person-filled"
            subtitle="Configure parameters for detecting recruiter workload and potential overload."
          >
            <RecruiterOverloadInsights
              value={settingsObj?.recruiterOverloadInsights}
              onChange={(recruiterOverloadInsights) => {
                setSettings(set => ({ ...set, recruiterOverloadInsights }))
              }}
            />
          </Accordian>
        </Content>
      </Body>
      {
        hasSettingsChanged && (
          <Footer>
            <FooterText>You have unsaved changes. Don’t forget to save your changes!</FooterText>
            <ButtonsContainer>
              <Button text="Discard" onClick={() => {
                setSettings(settings)
              }} />
              <Button text="Save changes" type="submit" disabled={error} onClick={handleSubmit} />
            </ButtonsContainer>
          </Footer>
        )
      }
    </SettingsContainer>
  );
};

export default Settings; 