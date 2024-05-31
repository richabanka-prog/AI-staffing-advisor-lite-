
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
import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';

const ProductSelection = () => {
  const { products, setEmbedUrl, dashboards } = useGlobalDataStore(useShallow((state) => ({
    products: state.products,
    setEmbedUrl: state.setEmbedUrl,
    dashboards: state.dashboards
  })))

  const {
    currentProduct, setCurrentProduct
  } = useGlobalFiltersStore()

  let [searchParams] = useSearchParams();
  let navigate = useNavigate();
  const [isDropdownOpen, toggleDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const handleProductSelect = (opt) => {
    if (!!opt?.route) {
      const params = Object.fromEntries([...searchParams])
      params[LOOKER_FILTER_KEYS.DASHBOARD_ID] = dashboards[opt.dashboardMapIdentifierKey].id
      setCurrentProduct(opt)
      const urlSearchParams = "?" + new URLSearchParams(params).toString();
      setEmbedUrl("")
      navigate({
        pathname: opt.route,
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
