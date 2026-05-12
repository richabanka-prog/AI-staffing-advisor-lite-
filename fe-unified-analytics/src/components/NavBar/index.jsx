import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  NavBarContainer,
  TitleAndFilterContainer,
  TitleContainer,
  Title,
  ProfileContainer,
  LogoContainer,
  AppSwitcher,
  NotificationIcon,
  RoadmapLogo,
  InsightIconContainer,
  InsightText,
} from "./styles";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";
import Icon from "../common/Icon";
import Logo from "../common/Logo";

import { useDeleteFilter, useEditFilter } from "../../api/filters";
import { filterApiUtil } from "./helpers";
import Mixpanel from "../../services/MixPanel";
import { getScreenName } from "../../utils/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { getAccountAppUrl } from "../../helpers/authHelpers";
import {
  CONVERSATIONAL_AI_FEEDBACK_ROUTE,
  MEDIA_PLANNER_ROUTE,
  MEDIA_PLANNER_ROUTE_IDENTIFIER,
  PROGRAMMATIC_ROUTE,
  ROADMAP_ROUTE,
} from "../../constants/AppRoutes";
import RoadmapNavBar from "../Roadmap/RoadmapNavBar";
import Tooltip from "../common/Tooltip";
import CustomerSelect from "../../modules/mediaplanner/components/CustomerSelect";
import { getItemFromLocalStorage } from "../../helpers/localStorageHelpers";
import { GLOBAL_FILTER_KEYS, LOCAL_STORAGE_KEYS } from "../../constants/AppConstants";
import { PERMISSIONS } from "../../constants/Permissions";

const NavBar = ({
  saveViewEnabled = true,
  isNavbarFilterVisible,
  roadmapIframeDetails,
  setRoadmapIframeDetails,
  isRoadmapFeatureEnabled,
  unseenRoadmapFeaturesCount,
  // isInsightsFeatureEnabled,
  onCopilotSelect,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate();
  let location = useLocation();

  const { hierarchy, permissions } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
      permissions: state.permissions,
    }))
  );

  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [animateCopilot, toggleAnimateCopilot] = useState(false);
  const [animateBgIcon, toggleAnimateBgIcon] = useState(false);

  const { mutateAsync: editFilter, isPending: isEditLoading } = useEditFilter();
  const { mutateAsync: deleteFilter, isPending: isDeleteLoading } = useDeleteFilter();

  const handleViewOptionChange = async (opt, payload) => {
    try {
      await filterApiUtil({
        option: opt,
        searchParams,
        setSearchParams,
        payload,
        editFilter,
        deleteFilter,
        navigate,
      });
      Mixpanel.trackEvent("Saved View Selected", {
        "Screen name": getScreenName(),
      });
    } catch (e) {
      console.log("error in filters", e);
    }
  };

  useEffect(() => {
    if (!hierarchy) return;
    toggleAnimateBgIcon(true);
    setTimeout(() => {
      toggleAnimateBgIcon(false);
    }, 6000);
  }, [hierarchy]);

  useEffect(() => {
    const initAppSwitcher = () => {
      window["appSwitcher"] &&
        window["appSwitcher"].init(
          {
            hostUrl: getAccountAppUrl(),
            botName: "appSwitch",
            widgetId: "app-switch",
            widgetContainerName: "appswitch-web-widget-container",
          },
          "app-switch"
        );
    };
    initAppSwitcher();
  }, []);

  const isRoadmapRoute = location.pathname === ROADMAP_ROUTE;
  const isMediaPlannerRoute = location.pathname.includes(MEDIA_PLANNER_ROUTE_IDENTIFIER);
  const isDefaultNavbar = !isRoadmapRoute;
  const isRoadmapIframeNavbar = isRoadmapRoute && !!roadmapIframeDetails;
  const showRoadmapIframe = !!roadmapIframeDetails?.navigateUrl;

  const isConvAIFeedbackRoute = location.pathname === CONVERSATIONAL_AI_FEEDBACK_ROUTE;
  const isProgrammaticRoute = location.pathname === PROGRAMMATIC_ROUTE;
  const isInsightsFeatureEnabled = (() => {
    if (!!(isProgrammaticRoute || isConvAIFeedbackRoute)) return true;
    return false;
  })();
  const isCopilotDisabled = (() => {
    // if (!!globalFilters?.[GLOBAL_FILTER_KEYS.CLIENT_ID]) return false;
    // return true;
    return false;
  })();

  const handleRoadmapIframeBackClick = () => {
    setRoadmapIframeDetails(null);
  };

  return (
    <NavBarContainer>
      {isDefaultNavbar && (
        <TitleAndFilterContainer>
          <TitleContainer>
            <Logo name="ua" height="22" width="22" />
            <Title>Unified Analytics</Title>
          </TitleContainer>
          <LogoContainer>
            {isMediaPlannerRoute ? (
              <CustomerSelect />
            ) : (
              <NavBarFilter
                loadingStates={{
                  edit: isEditLoading,
                  delete: isDeleteLoading,
                }}
                onFilterChange={handleViewOptionChange}
                isNavbarFilterVisible={isNavbarFilterVisible}
              />
            )}
          </LogoContainer>
        </TitleAndFilterContainer>
      )}

      {isRoadmapRoute && (
        <RoadmapNavBar
          isRoadmapIframeNavbar={isRoadmapIframeNavbar}
          handleRoadmapIframeBackClick={handleRoadmapIframeBackClick}
        />
      )}
      {/* <AppSwitcher id="app-switch"/> */}
      <ProfileContainer>
        {!showRoadmapIframe && (
          <>
            {isInsightsFeatureEnabled && !!hierarchy && (
              <div style={{ position: "relative", overflow: "visible" }}>
                <Tooltip
                  text={isCopilotDisabled ? "Please select a client" : "Ask Joveo"}
                  position="bottom"
                >
                  <InsightIconContainer
                    disabled={isCopilotDisabled}
                    onClick={() => {
                      if (isCopilotDisabled) return;
                      onCopilotSelect();
                    }}
                    animate={animateCopilot}
                    onMouseEnter={() => toggleAnimateCopilot(true)}
                    onMouseLeave={() => toggleAnimateCopilot(false)}
                  >
                    <Icon
                      name={animateCopilot ? "insightsIcon-white" : "insightsIcon"}
                      height="20"
                      width="20"
                      style={{ filter: "brightness(2)" }}
                    />
                    <InsightText animate={animateCopilot}>Ask Joveo</InsightText>
                  </InsightIconContainer>
                </Tooltip>
              </div>
            )}
            {isRoadmapFeatureEnabled && (
              <Link
                to={`${ROADMAP_ROUTE}?${searchParams.toString()}`}
                state={{ prevLocation: location.pathname }}
              >
                <RoadmapLogo>
                  <Tooltip text="What's new" position="bottom">
                    <Icon
                      name="giftbox"
                      alt="roadmap-logo"
                      height="24"
                      width="24"
                      style={{
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    />
                    {isRoadmapFeatureEnabled &&
                      !!unseenRoadmapFeaturesCount &&
                      unseenRoadmapFeaturesCount > 0 && (
                        <NotificationIcon>{unseenRoadmapFeaturesCount}</NotificationIcon>
                      )}
                  </Tooltip>
                </RoadmapLogo>
              </Link>
            )}
            <AppSwitcher id="app-switch" />
            <ProfileLogo />
          </>
        )}
      </ProfileContainer>
    </NavBarContainer>
  );
};

export default NavBar;
