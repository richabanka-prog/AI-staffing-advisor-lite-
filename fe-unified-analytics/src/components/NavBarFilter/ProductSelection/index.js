
import React, { useRef, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useNavigate, useSearchParams } from "react-router-dom";

import {
  ProductSelectionContainer,
  Button,
  OptionsContainer,
  Option
} from "./styles";

import Icon from '../../common/Icon';

import { useGlobalDataStore, useGlobalFiltersStore } from '../../../stores/global';
import useOnClickOutside from '../../../utils/useOnClickOutside';
import { DASHBOARD_MAP, LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';
import { CAREER_SITE_ROUTE } from '../../../constants/AppRoutes';

const ProductSelection = () => {
  const { dashboards, products } = useGlobalDataStore(useShallow((state) => ({
    dashboards: state.dashboards,
    products: state.products,
  })))

  const {
    globalFilters,
    currentProduct, setCurrentProduct
  } = useGlobalFiltersStore()

  let [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate();
  const [isDropdownOpen, toggleDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const handleProductSelect = (opt) => {
    const { route, dashboardKey } = DASHBOARD_MAP[opt.dashboardMapIdentifierKey]
    const dashboardId = dashboards?.[dashboardKey]?.id
    if (!!route) {
      const params = {
        ...Object.fromEntries([...searchParams]),
        // [LOOKER_FILTER_KEYS.DASHBOARD_ID]: dashboardId
      }
      setCurrentProduct(opt)
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      navigate({
        pathname: route,
        search: urlSearchParams,
      });
      toggleDropdown(false)
    }
  }

  useOnClickOutside(dropdownRef, () => {
    toggleDropdown(false)
  });

  if (!products?.length) return null

  return (
    <ProductSelectionContainer>
      <Button
        active={isDropdownOpen}
        onClick={() => {
          toggleDropdown(!isDropdownOpen)
        }}
      // style={dropdownButtonStyle}
      >
        {currentProduct?.display || ""}
        <Icon name="arrow-down-solid" alt="arrow" />
      </Button>
      {
        isDropdownOpen && (
          <OptionsContainer ref={dropdownRef}>
            {
              products.map((option) => (
                <Option
                  key={JSON.stringify(option)}
                  // style={customOptionStyle}
                  onClick={() => handleProductSelect(option)}
                >
                  {option?.display || ""}
                </Option>
              ))
            }
          </OptionsContainer>
        )
      }
    </ProductSelectionContainer>
  );
}

export default ProductSelection;
