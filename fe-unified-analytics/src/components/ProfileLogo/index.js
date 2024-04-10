import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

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
  EXCHANGE_VISIBILITY,
  EXCHANGE_VISIBILITY_VALUES,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";

import {
  getAvatarText,
  getMenuItems,
} from "./helpers";
import { logoutAndInvalidate } from "../../helpers/authHelper";
import useOnClickOutside from "../../utils/useOnClickOutside";
import mixpanel from "mixpanel-browser";

const ProfileLogo = ({
  username,
  lookerFilter,
  supportedCurrencies,
  primaryCurrency,
  exchangeVisibility
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate()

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
    mixpanel.reset();
  };

  const handleUpdateCurrency = (currencyKey) => {
    setIsOpen(!isOpen);

    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currencyKey,
    });
  };

  const handleJAXExchange = () => {
    const toSet = !isExchangeSet
    const jaxValue = toSet ? EXCHANGE_VISIBILITY_VALUES.OPEN : EXCHANGE_VISIBILITY_VALUES.CLOSE
    toggleExchange(toSet)
    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY]: jaxValue,
    });
    setIsOpen(false)
  }

  useEffect(() => {
    if (exchangeVisibility === EXCHANGE_VISIBILITY.OPEN) {
      const params = Object.fromEntries([...searchParams])
      const exchangeSet = params[LOOKER_FILTER_KEYS.EXCHANGE_VISIBILITY] === EXCHANGE_VISIBILITY_VALUES.OPEN
      toggleExchange(exchangeSet)
    }
  }, [searchParams, exchangeVisibility])

  const MENU_ITEMS = getMenuItems({
    lookerFilter, primaryCurrency, supportedCurrencies, handleLogout, handleUpdateCurrency, exchangeVisibility, isJaxSet: isExchangeSet, handleJAXExchange, searchParams, navigate, setIsOpen
  })

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    if (
      !isInitCurrencySet &&
      primaryCurrency !== CURRENCY_KEYS.DOLLAR &&
      !params[LOOKER_FILTER_KEYS.CURRENCY_RATE]
    ) {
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