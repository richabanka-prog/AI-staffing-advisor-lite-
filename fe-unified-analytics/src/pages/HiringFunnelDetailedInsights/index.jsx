import { useEffect } from "react";
import Icon from "../../components/common/Icon";
import { HIRING_FUNNEL_DETAILED_INSIGHTS_WIDGETS } from "./helpers";
import {
  ContentContainer,
  Header,
  HiringFunnelDetailedInsightsContainer,
  HomeButtomText,
  HomeButtonLink,
  Row,
  SkeletonContainer,
  TitleContainer,
} from "./styles";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../../components/common/Title";
import Mixpanel from "../../services/MixPanel";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../constants/AppConstants";
import { useGlobalFiltersStore } from "../../stores/global";
import { useShallow } from "zustand/react/shallow";
import { PROGRAMMATIC_ROUTE } from "../../constants/AppRoutes";

export const HiringFunnelDetailedInsights = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate();
  const { setEmbedUrl } = useGlobalFiltersStore(
    useShallow((state) => ({
      setEmbedUrl: state.setEmbedUrl,
    }))
  );

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    setEmbedUrl("");
    navigate({
      pathname: PROGRAMMATIC_ROUTE,
      search: urlSearchParams,
    });
  };

  useEffect(() => {
    Mixpanel.trackEvent("Detailed Insights Opened", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: "Hiring funnel",
    });
  }, []);

  return (
    <HiringFunnelDetailedInsightsContainer>
      <Header>
        <HomeButtonLink>
          <Icon
            name="arrow-circle-left"
            onClick={handleNavigateToHome}
            style={{ cursor: "pointer" }}
          />{" "}
          <HomeButtomText onClick={handleNavigateToHome}>Home</HomeButtomText>
        </HomeButtonLink>
        <TitleContainer>
          <Title
            text={"Hiring Analytics"}
            styles={{
              color: "var(--gray-900, #101828)",
              fontSize: "1.25rem",
              fontStyle: "normal",
              fontWeight: 600,
              lineHeight: "2.25rem",
            }}
          />
        </TitleContainer>
      </Header>
      <ContentContainer>
        {!!HIRING_FUNNEL_DETAILED_INSIGHTS_WIDGETS?.length &&
          HIRING_FUNNEL_DETAILED_INSIGHTS_WIDGETS.map((row, index) => (
            <Row key={row[0]?.widgetId} index={index}>
              {row.map((widget) => (
                <SkeletonContainer
                  style={{ flex: widget.widgetPosition.width }}
                  key={widget.widgetId}
                >
                  <widget.Component
                    data={widget.data}
                    config={widget.config}
                    filters={widget.filters}
                    dashboardId={widget.dashboardId}
                    onFilterChange={widget.onFilterChange}
                  />
                </SkeletonContainer>
              ))}
            </Row>
          ))}
      </ContentContainer>
    </HiringFunnelDetailedInsightsContainer>
  );
};

export default HiringFunnelDetailedInsights;
