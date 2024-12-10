import React, { useEffect } from "react";
import { useSearchParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  NavBarContainer,
  TitleAndFilterContainer,
  TitleContainer,
  Title,
  ProfileContainer,
  LogoContainer,
  HamburgerMenuContainer,
  AppSwitcher,
  NotificationIcon,
  RoadmapLogo,
} from "./styles";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";
import Icon from "../common/Icon";
import SaveFilters from "../SaveFilter";

import { useDeleteFilter, useEditFilter } from "../../api/filters";
import { filterApiUtil } from "./helpers";
import Mixpanel from "../../services/MixPanel";
import { getScreenName } from "../../utils/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { getAccountAppUrl } from "../../helpers/authHelper";
import { ROADMAP_ROUTE } from "../../constants/AppRoutes";
import RoadmapNavBar from "../Roadmap/RoadmapNavBar";

const NavBar = ({
  saveViewEnabled = true,
  setIsHamburgerMenuOpen,
  isHamburgerMenuOpen,
  isNavbarFilterVisible,
  roadmapIframe,
  setRoadmapIframe,
  showRoadmapFeature,
  unseenRoadmapFeaturesCount,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate();
  let location = useLocation();

  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    }))
  );

  const { mutateAsync: editFilter, isLoading: isEditLoading } = useEditFilter();
  const { mutateAsync: deleteFilter, isLoading: isDeleteLoading } =
    useDeleteFilter();

  const handleHamburgerClick = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(true);
  };

  const handleHamburgerClose = (event) => {
    event.preventDefault();
    setIsHamburgerMenuOpen(false);
  };

  const handleViewOptionChange = async (opt, payload) => {
    try {
      await filterApiUtil({
        option: opt,
        searchParams,
        setSearchParams,
        payload,
        editFilter,
        deleteFilter,
        dashboards,
        navigate,
      });
      Mixpanel.trackEvent("Saved View Selected", {
        "Screen name": getScreenName(),
      });
    } catch (e) {
      console.log("error in filters", e);
    }
  };

  const selectedTab = location?.pathname.startsWith(REPORTS_ROUTE) ? REPORTS_TABS.find(item => item.route === location?.pathname)?.title : ""
  // useEffect(() => {
  //   initAppSwitcher();
  // }, []);

  // const initAppSwitcher = () => {
  //   console.log("Implementing initAppSwitcher");
  //   window["appSwitcher"] &&
  //     window["appSwitcher"].init(
  //       {
  //         hostUrl: getAccountAppUrl(),
  //         botName: "appSwitch",
  //         widgetId: "app-switch",
  //         widgetContainerName: "appswitch-web-widget-container",
  //       },
  //       "app-switch"
  //     );
  // };

  const isRoadmapRoute = location.pathname === ROADMAP_ROUTE;
  const isDefaultNavbar = !isRoadmapRoute;
  const isRoadmapIframeNavbar = isRoadmapRoute && !!roadmapIframe;

  const handleRoadmapIframeBackClick = () => {
    setRoadmapIframe(null);
  }


  return (
    <NavBarContainer>
      {isDefaultNavbar && (
        <TitleAndFilterContainer>
          <TitleContainer>
            <Logo name="ua" />
            <Title>Analytics</Title>
          </TitleContainer>
          <LogoContainer>
            <HamburgerMenuContainer>
              {!isHamburgerMenuOpen && (
                <Icon
                  name="hamburger"
                  alt="hamburger"
                  onClick={handleHamburgerClick}
                />
              )}
              {isHamburgerMenuOpen && (
                <Icon
                  name="hamburger-close"
                  alt="hamburger-close"
                  onClick={handleHamburgerClose}
                />
              )}
            </HamburgerMenuContainer>
            <NavBarFilter
              loadingStates={{
                edit: isEditLoading,
                delete: isDeleteLoading,
              }}
              onFilterChange={handleViewOptionChange}
              isNavbarFilterVisible={isNavbarFilterVisible}
            />
          </LogoContainer>
        </TitleAndFilterContainer>
      )}

      {isRoadmapRoute && (
        <RoadmapNavBar
          isRoadmapIframeNavbar={isRoadmapIframeNavbar}
          handleRoadmapIframeBackClick={handleRoadmapIframeBackClick}
          searchParams={searchParams}
        />
      )}
      {/* <AppSwitcher id="app-switch"/> */}
      <ProfileContainer>
        {!roadmapIframe && (
          <>
            {showRoadmapFeature && (
              <Link to={`${ROADMAP_ROUTE}?${searchParams.toString()}`}>
                <RoadmapLogo>
                  <Icon
                    name="giftbox"
                    alt="roadmap-logo"
                    style={{
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  />
                  {showRoadmapFeature &&
                    !!unseenRoadmapFeaturesCount &&
                    unseenRoadmapFeaturesCount > 0 && (
                      <NotificationIcon>
                        {unseenRoadmapFeaturesCount}
                      </NotificationIcon>
                    )}
                </RoadmapLogo>
              </Link>
            )}
            <ProfileLogo />
          </>
        )}
      </ProfileContainer>
    </NavBarContainer>
  );
};

export default NavBar;
