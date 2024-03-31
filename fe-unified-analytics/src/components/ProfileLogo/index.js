import React, { useEffect, useRef, useState, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import DropdownMenuItem from "../common/DropdownMenuItem";

import { logoutAndInvalidate } from "../../helpers/authHelper";
import CURRENCY_LIST_OBJ from "../../constants/currenciesList";

import {
  CURRENCY_KEYS,
  CURRENCY_KEY_TO_SIGN_MAP,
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
import { getCurrencySymbolImg } from "./helper";
import { SCHEDULES_ROUTE } from "../../constants/AppRoutes";

const ProfileLogo = ({
  username,
  lookerFilter,
  supportedCurrencies,
  primaryCurrency,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);
  const [isInitCurrencySet, toggleInitCurrencySet] = useState(false);
  const dropdownRef = useRef(null);

  const email = localStorage.getItem("email");

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    setIsOpen(false);
    logoutAndInvalidate();
  };

  const handleOutsideClick = useCallback(
    (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    },
    [dropdownRef]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [handleOutsideClick]);

  const getAvatarText = (username) => {
    if (!username) {
      return "U";
    }

    return username
      .split(" ")
      .map((name) => name[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const handleUpdateCurrency = (currencyKey) => {
    setIsOpen(!isOpen);

    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currencyKey,
    });
  };

  const isSelectedCurrency = (currencyKey) => {
    const { [LOOKER_FILTER_KEYS.CURRENCY_RATE]: lookerCurrencyKey } =
      lookerFilter || {};

    if (
      !!lookerCurrencyKey &&
      supportedCurrencies.includes(lookerCurrencyKey)
    ) {
      return currencyKey === lookerCurrencyKey;
    }

    return currencyKey === primaryCurrency;
  };

  const getCurrencySymbol = () => {
    const { [LOOKER_FILTER_KEYS.CURRENCY_RATE]: lookerCurrencyKey } =
      lookerFilter || {};

    if (
      !!lookerCurrencyKey &&
      supportedCurrencies.includes(lookerCurrencyKey)
    ) {
      return CURRENCY_KEY_TO_SIGN_MAP[lookerCurrencyKey];
    }

    return CURRENCY_KEY_TO_SIGN_MAP[primaryCurrency];
  };

  const getCurrencySubmenuList = () => {
    if (!supportedCurrencies || supportedCurrencies.length === 0) {
      return null;
    }

    const currencySubmenuList = supportedCurrencies.map((currency) => ({
      text: `${CURRENCY_LIST_OBJ[currency].currencyName} (${CURRENCY_KEY_TO_SIGN_MAP[currency]})`,
      isSelected: isSelectedCurrency(CURRENCY_LIST_OBJ[currency].currencyKey),
      onClick: (event) => {
        event.stopPropagation();
        handleUpdateCurrency(CURRENCY_LIST_OBJ[currency].currencyKey);
      },
    }));

    return currencySubmenuList;
  };

  const getCurrencyLabel = () => {
    const { [LOOKER_FILTER_KEYS.CURRENCY_RATE]: lookerCurrencyKey } =
      lookerFilter || {};

    let selectedCurrency = primaryCurrency;

    if (
      !!lookerCurrencyKey &&
      supportedCurrencies.includes(lookerCurrencyKey)
    ) {
      selectedCurrency = lookerCurrencyKey;
    }

    return primaryCurrency === selectedCurrency
      ? "Primary Currency"
      : "Currency";
  };

  const menuItems = [
    {
      text: "English",
      prefixIconRequired: true,
      prefixIconSrc: "world",
      prefixIconAltText: "world",
      endIconSrc: "left",
      isDisabled: true,
      onClick: (event) => {
        event.stopPropagation();
      },
      submenu: [
        {
          text: "English",
          isSelected: true,
          onClick: () => { },
        },
      ],
    },
    {
      text: `${getCurrencyLabel()} (${getCurrencySymbol()})`,
      prefixIconRequired: true,
      prefixIconSrc: getCurrencySymbolImg({
        lookerFilter,
        primaryCurrency,
        supportedCurrencies,
      }),
      prefixIconAltText: "currencyIcon",
      isSeparatorRequired: true,
      endIconSrc: "left",
      submenu: getCurrencySubmenuList(),
      onClick: (event) => {
        event.stopPropagation();
      },
      isDisabled:
        !getCurrencySubmenuList() || getCurrencySubmenuList().length <= 1,
    },
    {
      text: "Scheduled reports",
      prefixIconRequired: true,
      onClick: () => {
        const params = Object.fromEntries([...searchParams]);
        const urlSearchParams = "?" + new URLSearchParams(params).toString();
        navigate({
          pathname: SCHEDULES_ROUTE,
          search: urlSearchParams,
        });
        setIsOpen(false)
      },
      prefixIconSrc: "scheduledreport",
      prefixIconAltText: "schedules",
    },
    {
      text: "Logout",
      prefixIconRequired: true,
      onClick: handleLogout,
      prefixIconSrc: "logout",
      prefixIconAltText: "logout",
    },
  ];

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
          {menuItems.map((menuItem) => (
            <span key={menuItem.text}>
              <DropdownMenuItem
                key={menuItem.text}
                menuItem={menuItem}
                onClick={menuItem.onClick}
              />
              {menuItem.isSeparatorRequired ? <Separator /> : null}
            </span>
          ))}
        </DropdownMenuItemList>
      </DropdownMenuItemListContainer>
    </ProfileLogoContainer>
  );
};

export default ProfileLogo;
