import React, { useEffect } from "react";
import { useSearchParams, useNavigate, useLocation, Link } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  NavBarContainer,
  Title,
  ProfileContainer,
  LogoContainer,
  HamburgerMenuContainer,
  AppSwitcher,
  RoadmapNavBarContainer,
  RoadmapNavBarHeader,
  RoadmapIframeBackButton,
  RoadmapIframeBackButtonText,
} from "./styles";

import ProfileLogo from "../ProfileLogo";
import NavBarFilter from "../NavBarFilter";
import Icon from "../common/Icon";

import { useDeleteFilter, useEditFilter } from "../../api/filters";
import { filterApiUtil } from "./helpers";
import Mixpanel from "../../services/MixPanel";
import { getScreenName } from "../../utils/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import { getAccountAppUrl } from "../../helpers/authHelper";
import { ROADMAP_ROUTE } from "../../constants/AppRoutes";

const NavBar = ({
  setIsHamburgerMenuOpen,
  isHamburgerMenuOpen,
  isNavbarFilterVisible,
  roadmapIframe,
  setRoadmapIframe,
  showRoadmapFeature,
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
      )}
      
      {isRoadmapRoute && (
        <RoadmapNavBarContainer>
          {isRoadmapIframeNavbar ? (
            <RoadmapIframeBackButton onClick={handleRoadmapIframeBackClick}>
              <Icon
                name="arrow-circle-left"
                alt="arrow-circle-left"
                height="20"
                width="20"
                style={{ cursor: "pointer", filter: "invert(1) brightness(2)" }}
              />
              <RoadmapIframeBackButtonText>Back</RoadmapIframeBackButtonText>
            </RoadmapIframeBackButton>
          ) : (
            <>
              <Icon
                name="arrow-full-right-white"
                alt="arrow-full-right-white"
                height="24"
                width="24"
                style={{ color: "#fff !important", cursor: "pointer" }}
                onClick={() => navigate('/')}
              />
              <RoadmapNavBarHeader>What's new</RoadmapNavBarHeader>
            </>
          )}
        </RoadmapNavBarContainer>
      )}

      <ProfileContainer>
        {!roadmapIframe && (
          <>
            {showRoadmapFeature && <Link to={ROADMAP_ROUTE}>
              <Icon 
                name="giftbox" 
                alt="roadmap-logo" 
                style={{ 
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                className="roadmap-logo"
              />
            </Link>}
            <ProfileLogo />
          </>
        )}
      </ProfileContainer>
    </NavBarContainer>
  );
};

export default NavBar;
