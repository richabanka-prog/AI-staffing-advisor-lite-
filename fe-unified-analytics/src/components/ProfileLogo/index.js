import React, { useEffect, useRef, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import { logoutAndInvalidate } from "../../helpers/authHelper";

import { world, left, logout } from "../../assets/icons";
import CURRENCY_LIST_OBJ from "../../constants/currenciesList";

import DropdownMenuItem from "../common/DropdownMenuItem";

import {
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
  TimezoneItem,
} from "./styles";
import { getCurrencySymbolImg } from "./helper";

const ProfileLogo = ({
  username,
  lookerFilter,
  setLookerFilter,
  supportedCurrencies,
  primaryCurrency,
  timezone,
}) => {
  let [searchParams, setSearchParams] = useSearchParams();

  const [isOpen, setIsOpen] = useState(false);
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
    setLookerFilter({
      ...lookerFilter,
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currencyKey,
    });
    setIsOpen(!isOpen);

    setSearchParams({
      ...Object.fromEntries([...searchParams]),
      [LOOKER_FILTER_KEYS.CURRENCY_RATE]: currencyKey,
    });
  };

  const isSelectedCurrency = (currencyKey) => {
    const { [LOOKER_FILTER_KEYS.CURRENCY_RATE]: lookerCurrencyKey } =
      lookerFilter;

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
      lookerFilter;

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
      lookerFilter;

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
      prefixIconSrc: world,
      prefixIconAltText: "world",
      endIconSrc: left,
      isDisabled: true,
      onClick: (event) => {
        event.stopPropagation();
      },
      submenu: [
        {
          text: "English",
          isSelected: true,
          onClick: () => {
            console.log("Clicked English");
          },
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
      endIconSrc: left,
      submenu: getCurrencySubmenuList(),
      onClick: (event) => {
        event.stopPropagation();
      },
      isDisabled:
        !getCurrencySubmenuList() || getCurrencySubmenuList().length <= 1,
    },
    {
      text: "Logout",
      prefixIconRequired: true,
      onClick: handleLogout,
      prefixIconSrc: logout,
      prefixIconAltText: "logout",
    },
  ];

  return (
    <ProfileLogoContainer ref={dropdownRef}>
      <DropdownButton onClick={toggleDropdown}>
        {getAvatarText(username)}
      </DropdownButton>
      <DropdownMenuItemListContainer className={isOpen ? "active" : ""}>
        <Username>{username}</Username>
        <Email>{email}</Email>
        <Separator />
        <TimezoneItem>
          <span className="time-zone">Timezone: </span>
          <span>&nbsp;{timezone ? timezone : ""}</span>
        </TimezoneItem>
        <Separator />
        <DropdownMenuItemList>
          {menuItems.map((menuItem) => (
            <>
              <DropdownMenuItem
                menuItem={menuItem}
                onClick={menuItem.onClick}
              />
              {menuItem.isSeparatorRequired ? <Separator /> : null}
            </>
          ))}
        </DropdownMenuItemList>
      </DropdownMenuItemListContainer>
    </ProfileLogoContainer>
  );
};

export default ProfileLogo;
