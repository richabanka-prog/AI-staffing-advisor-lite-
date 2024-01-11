import React, { useCallback } from "react";

import {
  ViewMoreFullPageContainer,
  HeaderContainer,
  HomeButtonLink,
  HomeButtomText,
  TitleContainer
} from "./styles";

import ViewMore from "../ViewMore";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Icon, Title } from "../common";

const ViewMoreFullPage = ({
  dashboards,
  dbDetails,
  lookerFilter,
  advancedFilters,
  advancedFilterOptions,
  uiConfig,
}) => {
  let navigate = useNavigate();
  let [searchParams] = useSearchParams();

  const handleNavigateToHome = useCallback(() => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: "/",
      search: urlSearchParams,
    });
  }, [navigate, searchParams]);

  // if (!dbDetails) {
  //   handleNavigateToHome();
  // }

  return (
    <ViewMoreFullPageContainer>
      <HeaderContainer screenWidth={uiConfig?.width}>
        <HomeButtonLink screenWidth={uiConfig?.width}>
          <Icon
            name="arrow-circle-left"
            onClick={handleNavigateToHome}
            style={{ cursor: "pointer" }}
          />{" "}
          <HomeButtomText onClick={handleNavigateToHome}>Home</HomeButtomText>
        </HomeButtonLink>
        <TitleContainer screenWidth={uiConfig?.width}>
        <Icon
            name="arrow-left"
            onClick={handleNavigateToHome}
            style={{ cursor: "pointer", color: '#000000' }}
          />
        <Title
         text={'Compare'}
          // text={dbDetails?.title}
          styles={{
            color: "var(--gray-900, #101828)",
            fontSize: "1.25rem",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: "2.25rem",
          }}
        />
        </TitleContainer>
      </HeaderContainer>
      <ViewMore
        dashboards={dashboards}
        dbDetails={dbDetails}
        lookerFilter={lookerFilter}
        advancedFilters={advancedFilters}
        advancedFilterOptions={advancedFilterOptions}
        isFullPage={true}
        loaderContainerStyle={{ position: "absolute", top: "-10%" }}
        pixelConfig={uiConfig}
      />
    </ViewMoreFullPageContainer>
  );
};

export default ViewMoreFullPage;
