import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import DropdownMenuItem from "../common/DropdownMenuItem";

import {
  CURRENCY_KEYS,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";

import {
  DropdownButton,
  DropdownMenuItemList,
  DropdownMenuItemListContainer,
  ProfileLogoContainer,
  Username,
  Email,
  Separator,
} from "./styles";

import {
  getAvatarText,
  getMenuItems,
} from "./helpers";

import { logoutAndInvalidate } from "../../helpers/authHelper";
import useOnClickOutside from "../../utils/useOnClickOutside";

const ProfileLogo = ({
  username,
  lookerFilter,
  supportedCurrencies,
  primaryCurrency,
  exchangeVisibility
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [isInitCurrencySet, toggleInitCurrencySet] = useState(false);
  const [isExchangeSet, toggleExchange] = useState(false)
  const dropdownRef = useRef(null);

  const email = localStorage.getItem("email");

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
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currencyKey,
    });
  };

  const handleJAXExchange = () => {
    console.log("in set")
    toggleExchange(!isExchangeSet)
  }

  const MENU_ITEMS = getMenuItems({
    lookerFilter, primaryCurrency, supportedCurrencies, handleLogout, handleUpdateCurrency, exchangeVisibility, isJaxSet: isExchangeSet, handleJAXExchange
  })

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    if (
      !isInitCurrencySet &&
      primaryCurrency !== CURRENCY_KEYS.DOLLAR &&
      !params[LOOKER_FILTER_KEYS.CURRENCY_RATE]
    ) {
      console.log("Setting primary currency", primaryCurrency);
      setSearchParams({
        ...params,
        [LOOKER_FILTER_KEYS.CURRENCY_RATE]: primaryCurrency,
      });
      toggleInitCurrencySet(true);
    }
  }, [primaryCurrency, isInitCurrencySet, searchParams, setSearchParams]);

  useOnClickOutside(dropdownRef, () => {
    setIsOpen(false)
  });

  return (
    <ProfileLogoContainer ref={dropdownRef}>
      <DropdownButton onClick={toggleDropdown}>
        {getAvatarText(username)}
      </DropdownButton>
      <DropdownMenuItemListContainer className={isOpen ? "active" : ""}>
        <Username>{username}</Username>
        <Email>{email}</Email>
        <Separator />
        <DropdownMenuItemList>
          {MENU_ITEMS.map((menuItem) => (
            <span key={menuItem.text}>
              {
                !!menuItem?.element
                  ? menuItem.element()
                  : (
                    <DropdownMenuItem
                      key={menuItem.text}
                      menuItem={menuItem}
                      onClick={menuItem.onClick}
                    />
                  )
              }
              {menuItem.isSeparatorRequired ? <Separator /> : null}
            </span>
          ))}
        </DropdownMenuItemList>
      </DropdownMenuItemListContainer>
    </ProfileLogoContainer>
  );
};

export default ProfileLogo;