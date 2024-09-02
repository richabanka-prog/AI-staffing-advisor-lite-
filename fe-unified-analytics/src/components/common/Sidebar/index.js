import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";

import {
  SidebarContainer,
  Title,
  Header,
  ContentContainer,
  EmptyContainer,
  OverviewContainer
} from "./styles";

import Section from "./Section";
import Logo from "../Logo";
import Loader from "../Loader";
import Option from "./Section/Option";

import { useGlobalDataStore, useGlobalFiltersStore } from "../../../stores/global";
import { getSections } from "./helpers";
import { COMMON_GLOBAL_FILTERS, LOOKER_FILTER_KEYS, UNIFIED_VIEW_IDENTIFIERS } from "../../../constants/AppConstants";

const Sidebar = ({
  dashboardList,
  updateDashboard
}) => {
  let [searchParams] = useSearchParams();
  let navigate = useNavigate();
  let location = useLocation()

  const {
    products,
    hierarchy,
    dashboards,
    setEmbedUrl
  } = useGlobalDataStore(useShallow((state) => ({
    products: state.products,
    dashboards: state.dashboards,
    hierarchy: state.hierarchy,
    setEmbedUrl: state.setEmbedUrl
  })))

  const {
    currentProduct, setCurrentProduct,
  } = useGlobalFiltersStore(useShallow((state) => ({
    currentProduct: state.currentProduct,
    setCurrentProduct: state.setCurrentProduct,
  })))

  const [selectedOption, setSelectedOption] = useState(null)

  const sections = getSections(dashboardList, products)

  const handleProductSelect = (opt) => {
    if (!!opt?.route) {
      const params = Object.fromEntries([...searchParams])
      const dashboardId = !!opt.dashboardMapIdentifierKey ? dashboards[opt.dashboardMapIdentifierKey].id : ""
      if (!!dashboardId) {
        params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = dashboards[opt.dashboardMapIdentifierKey].id
      }
      setCurrentProduct(opt)
      setSelectedOption(opt)
      if (!!params[LOOKER_FILTER_KEYS.FILTER_ID]) {
        delete params[LOOKER_FILTER_KEYS.FILTER_ID]
      }
      if (opt?.globalFilters) {
        const commonFilters = [...COMMON_GLOBAL_FILTERS, ...opt?.globalFilters]
        Object.keys(params).forEach(item => {
          if (!commonFilters.includes(item)) {
            delete params[item]
          }
        })
      }
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      setEmbedUrl("")
      navigate({
        pathname: opt.route,
        search: urlSearchParams,
      });
    }
  }

  useEffect(() => {
    if (!!currentProduct) {
      setSelectedOption({ ...currentProduct, title: currentProduct?.title || currentProduct.display })
    }
  }, [currentProduct])

  const shouldShowOverview = (() => {
    if (!hierarchy) return false
    const doesHaveAccess = !!products?.find(item => item.productKey === UNIFIED_VIEW_IDENTIFIERS.productKey)
    if (!doesHaveAccess) return false
    const isSingleAccountAndProduct = (hierarchy[UNIFIED_VIEW_IDENTIFIERS.productKey]?.length === 1) && (products.length === 2)
    if (isSingleAccountAndProduct) return false
    return true
  })()


  return (
    <SidebarContainer>
      <Header>
        <Logo name="ua" />
        <Title>Analytics</Title>
      </Header>
      {
        !!products?.length && (
          <ContentContainer>
            {
              shouldShowOverview && (
                <OverviewContainer>
                  <Option
                    icon={UNIFIED_VIEW_IDENTIFIERS.icon}
                    hoverIcon={`${UNIFIED_VIEW_IDENTIFIERS.icon}-active`}
                    text={UNIFIED_VIEW_IDENTIFIERS.display}
                    active={location.pathname === UNIFIED_VIEW_IDENTIFIERS.route}
                    onClick={() => {
                      handleProductSelect(UNIFIED_VIEW_IDENTIFIERS)
                    }}
                  />
                </OverviewContainer>
              )
            }
            {
              sections?.map(section => (
                <Section
                  key={section.title}
                  title={section.title}
                  options={section.options}
                  active={selectedOption}
                  onChange={handleProductSelect}
                  onSelectExpandedOption={updateDashboard}
                />
              ))
            }
          </ContentContainer>
        )
      }
      {
        !products?.length && (
          <EmptyContainer>
            <Loader />
          </EmptyContainer>
        )
      }
    </SidebarContainer>
  );
};

export default Sidebar;
