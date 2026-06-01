import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useShallow } from "zustand/react/shallow";

import {
  DropdownButton,
  DropdownMenuItemList,
  DropdownMenuItemListContainer,
  ProfileLogoContainer,
  Username,
  Email,
  Separator,
} from "./styles";

import DropdownMenuItem from "../common/DropdownMenuItem";

import {
  CURRENCY_KEYS,
  LOCAL_STORAGE_KEYS,
  EXCHANGE_VISIBILITY,
  EXCHANGE_VISIBILITY_VALUES,
  GLOBAL_FILTER_KEYS,
} from "../../constants/AppConstants";

import { getAvatarText, getMenuItems } from "./helpers";
import { logoutAndInvalidate } from "../../helpers/authHelpers";
import useOnClickOutside from "../../utils/useOnClickOutside";
import { getItemFromLocalStorage, setItemInLocalStorage } from "../../helpers/localStorageHelpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";
import CURRENCY_LIST_OBJ from "../../constants/Currencies";

const SUPPORTED_CURRENCIES = Object.keys(CURRENCY_LIST_OBJ);

const ProfileLogo = () => {
  let [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { userDetails } = useGlobalDataStore(
    useShallow((state) => ({
      userDetails: state.userDetails,
    }))
  );

  const { globalFilters, currentProduct, dateFormat, setDateFormat } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
      dateFormat: state.dateFormat,
      setDateFormat: state.setDateFormat,
    }))
  );

  const [isOpen, setIsOpen] = useState(false);
  const [isExchangeSet, toggleExchange] = useState(false);
  const dropdownRef = useRef(null);

  const email = getItemFromLocalStorage(LOCAL_STORAGE_KEYS.EMAIL);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    setIsOpen(false);
    logoutAndInvalidate();
  };

  const handleUpdateCurrency = (currencyKey) => {
    setIsOpen(!isOpen);

    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: currencyKey,
    });
  };

  const handleJAXExchange = () => {
    const toSet = !isExchangeSet;
    const jaxValue = toSet ? EXCHANGE_VISIBILITY_VALUES.OPEN : EXCHANGE_VISIBILITY_VALUES.CLOSE;
    toggleExchange(toSet);
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY]: jaxValue,
    });
    setItemInLocalStorage(LOCAL_STORAGE_KEYS.EXCHANGE_VISIBILITY, jaxValue);
  };

  const handleUpdateDateFormat = (dateFormat) => {
    setDateFormat(dateFormat);
    setItemInLocalStorage(LOCAL_STORAGE_KEYS.DATE_FORMAT, dateFormat);
    setIsOpen(false);
  };

  useEffect(() => {
    if (userDetails?.exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) {
      const params = Object.fromEntries([...searchParams]);
      const exchangeSet =
        params[GLOBAL_FILTER_KEYS.EXCHANGE_VISIBILITY] === EXCHANGE_VISIBILITY_VALUES.OPEN;
      toggleExchange(exchangeSet);
    }
  }, [searchParams, userDetails?.exchangeVisibility]);

  const MENU_ITEMS = getMenuItems({
    globalFilters,
    dateFormat,
    handleUpdateDateFormat,
    primaryCurrency: userDetails?.primaryCurrency,
    supportedCurrencies: SUPPORTED_CURRENCIES,
    handleLogout,
    handleUpdateCurrency,
    exchangeVisibility: userDetails?.exchangeVisibility,
    isJaxSet: isExchangeSet,
    handleJAXExchange,
    searchParams,
    navigate,
    setIsOpen,
    currentProduct,
  });

  useOnClickOutside(dropdownRef, () => {
    setIsOpen(false);
  });

  if (!userDetails?.name) return null;

  return (
    <ProfileLogoContainer ref={dropdownRef}>
      <DropdownButton onClick={toggleDropdown}>{getAvatarText(userDetails?.name)}</DropdownButton>
      <DropdownMenuItemListContainer className={isOpen ? "active" : ""}>
        <Username>{userDetails?.name}</Username>
        <Email>{email}</Email>
        <Separator />
        <DropdownMenuItemList>
          {MENU_ITEMS.map((menuItem) => (
            <span key={menuItem.text} onClick={menuItem.onClick}>
              {!!menuItem?.element ? (
                menuItem.element()
              ) : (
                <DropdownMenuItem key={menuItem.text} menuItem={menuItem} />
              )}
              {menuItem.isSeparatorRequired ? <Separator /> : null}
            </span>
          ))}
        </DropdownMenuItemList>
      </DropdownMenuItemListContainer>
    </ProfileLogoContainer>
  );
};

export default ProfileLogo;
