import React from "react";

import {
  ViewMoreFullPageContainer,
  HeaderContainer,
  HomeButtonLink,
  HomeButtomText,
} from "./styles";

import ViewMore from "../ViewMore";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Icon, Title } from "../common";

const ViewMoreFullPage = ({
  dashboards,
  dbDetails,
  lookerFilter,
  advancedFilters,
}) => {
  const location = useLocation();
  let navigate = useNavigate();
  let [searchParams, setSearchParams] = useSearchParams();

  const title = location.state?.title;

  const handleNavigateToHome = () => {
    const params = Object.fromEntries([...searchParams]);
    const urlSearchParams = "?" + new URLSearchParams(params).toString();
    navigate({
      pathname: "/",
      search: urlSearchParams,
    });
  };

  return (
    <ViewMoreFullPageContainer>
      <HeaderContainer>
        <HomeButtonLink onClick={handleNavigateToHome}>
          <Icon name="arrowCircleLeft" /> <HomeButtomText>Home</HomeButtomText>
        </HomeButtonLink>
        <Title
          text={title}
          styles={{
            color: "var(--gray-900, #101828)",
            fontSize: "1.25rem",
            fontStyle: "normal",
            fontWeight: 600,
            lineHeight: "2.25rem",
          }}
        />
      </HeaderContainer>
      <ViewMore
        dashboards={dashboards}
        dbDetails={dbDetails}
        lookerFilter={lookerFilter}
        advancedFilters={advancedFilters}
      />
    </ViewMoreFullPageContainer>
  );
};

export default ViewMoreFullPage;
