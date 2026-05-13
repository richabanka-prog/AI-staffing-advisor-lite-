import Icon from "../common/Icon";
import Switch from "../common/Switch";

import { JAXItemContainer, JAXItemText } from "./styles";

import {
  COMPETITOR_INSIGHTS_IDENTIFIERS,
  CURRENCY_KEYS,
  CURRENCY_KEY_TO_SIGN_MAP,
  EXCHANGE_VISIBILITY,
  GLOBAL_FILTER_KEYS,
  MARKET_INSIGHTS_IDENTIFIERS,
  PROGRAMMATIC_IDENTIFIERS,
  REPORTS_IDENTIFIERS,
} from "../../constants/AppConstants";
import { SCHEDULES_ROUTE } from "../../constants/AppRoutes";
import CURRENCY_LIST_OBJ from "../../constants/Currencies";

const CURRENCY_ICON_MAP = {
  [CURRENCY_KEYS.DOLLAR]: "dollar",
  [CURRENCY_KEYS.EURO]: "euro",
  [CURRENCY_KEYS.POUND]: "gbp",
  [CURRENCY_KEYS.INDIAN_RUPEE]: "rupee",
  [CURRENCY_KEYS.CANADIAN_DOLLAR]: "dollar",
  [CURRENCY_KEYS.SWISS_FRANC]: "chf",
  [CURRENCY_KEYS.AUSTRALIAN_DOLLAR]: "dollar",
  [CURRENCY_KEYS.SINGAPORE_DOLLAR]: "dollar",
  [CURRENCY_KEYS.MEXICAN_PESO]: "dollar",
  [CURRENCY_KEYS.ARGENTINE_PESO]: "dollar",
};

const DATE_FORMATS = [
  {
    value: "YYYY-MM-DD",
    label: "YYYY-MM-DD",
  },
  {
    value: "MM/DD/YYYY",
    label: "MM/DD/YYYY",
  },
  {
    value: "DD-MM-YYYY",
    label: "DD-MM-YYYY",
  },
];

const getExchangeVisibility = (value, handleChange) => {
  return (
    <JAXItemContainer>
      <Icon
        className="dropdown-menu-item-icon jax"
        name="jax"
        height="24"
        width="24"
        alt="JAX visibility toggle"
      />
      <JAXItemText>Exchange visibility</JAXItemText>
      <Switch
        value={value}
        onChange={handleChange}
        style={{ marginTop: "0.2rem", marginLeft: "0.7rem" }}
      />
    </JAXItemContainer>
  );
};

export const getCurrencySymbolImg = ({ globalFilters, primaryCurrency, supportedCurrencies }) => {
  const { [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: currencyKey } = globalFilters || {};

  if (!!currencyKey && supportedCurrencies.includes(currencyKey)) {
    return CURRENCY_ICON_MAP[currencyKey];
  }

  return CURRENCY_ICON_MAP[primaryCurrency];
};

export const getAvatarText = (username) => {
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

export const getCurrencyLabel = (globalFilters, primaryCurrency, supportedCurrencies) => {
  const { [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: currencyKey } = globalFilters || {};

  let selectedCurrency = primaryCurrency;

  if (!!currencyKey && supportedCurrencies.includes(currencyKey)) {
    selectedCurrency = currencyKey;
  }

  return primaryCurrency === selectedCurrency ? "Primary Currency" : "Currency";
};

export const getCurrencySymbol = (globalFilters, primaryCurrency, supportedCurrencies) => {
  const { [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: currencyKey } = globalFilters || {};

  if (!!currencyKey && supportedCurrencies.includes(currencyKey)) {
    return CURRENCY_KEY_TO_SIGN_MAP[currencyKey];
  }

  return CURRENCY_KEY_TO_SIGN_MAP[primaryCurrency];
};

export const getCurrencySubmenuList = (
  globalFilters,
  primaryCurrency,
  supportedCurrencies,
  handleUpdateCurrency
) => {
  if (!supportedCurrencies || supportedCurrencies.length === 0) {
    return null;
  }

  const currencySubmenuList = supportedCurrencies.map((currency) => ({
    text: `${CURRENCY_LIST_OBJ[currency].currencyName} (${CURRENCY_KEY_TO_SIGN_MAP[currency]})`,
    isSelected: isSelectedCurrency(
      CURRENCY_LIST_OBJ[currency].currencyKey,
      globalFilters,
      primaryCurrency,
      supportedCurrencies
    ),
    onClick: (event) => {
      event.stopPropagation();
      handleUpdateCurrency(CURRENCY_LIST_OBJ[currency].currencyKey);
    },
  }));

  return currencySubmenuList;
};

export const isSelectedCurrency = (
  selectedCurrencyKey,
  globalFilters,
  primaryCurrency,
  supportedCurrencies
) => {
  const { [GLOBAL_FILTER_KEYS.CURRENCY_RATE]: currencyKey } = globalFilters || {};

  if (!!currencyKey && supportedCurrencies.includes(currencyKey)) {
    return selectedCurrencyKey === currencyKey;
  }

  return currencyKey === primaryCurrency;
};

export const getMenuItems = ({
  globalFilters,
  primaryCurrency,
  supportedCurrencies,
  handleUpdateCurrency,
  handleLogout,
  isJaxSet,
  exchangeVisibility,
  searchParams,
  handleJAXExchange,
  navigate,
  setIsOpen,
  currentProduct,
  dateFormat,
  handleUpdateDateFormat,
}) => [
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
        onClick: () => {},
      },
    ],
  },
  {
    text: `${getCurrencyLabel(globalFilters, primaryCurrency, supportedCurrencies)}
        (${getCurrencySymbol(globalFilters, primaryCurrency, supportedCurrencies)}
        )`,
    prefixIconRequired: true,
    prefixIconSrc: getCurrencySymbolImg({
      globalFilters,
      primaryCurrency,
      supportedCurrencies,
    }),
    prefixIconAltText: "currencyIcon",
    isSeparatorRequired: true,
    endIconSrc: "left",
    submenu: getCurrencySubmenuList(
      globalFilters,
      primaryCurrency,
      supportedCurrencies,
      handleUpdateCurrency
    ),
    onClick: (event) => {
      event.stopPropagation();
    },
    isDisabled:
      !getCurrencySubmenuList(
        globalFilters,
        primaryCurrency,
        supportedCurrencies,
        handleUpdateCurrency
      ) ||
      getCurrencySubmenuList(
        globalFilters,
        primaryCurrency,
        supportedCurrencies,
        handleUpdateCurrency
      ).length <= 1,
  },
  {
    text: `Date format`,
    prefixIconRequired: true,
    prefixIconSrc: "calendar-filled",
    className: "date-format-menu-item",
    prefixIconAltText: "date format",
    isSeparatorRequired: true,
    endIconSrc: "left",
    infoText:
      "Spreadsheet applications like Excel may automatically change date formats based on your local settings when opening downloaded reports",
    submenu: DATE_FORMATS.map((df) => ({
      text: df.label,
      isSelected: df.value === dateFormat,
      onClick: () => {
        handleUpdateDateFormat(df.value);
      },
    })),
    onClick: (event) => {
      event.stopPropagation();
    },
  },
  ...((currentProduct?.productKey === PROGRAMMATIC_IDENTIFIERS.productKey ||
    currentProduct?.productKey === MARKET_INSIGHTS_IDENTIFIERS.productKey ||
    currentProduct?.productKey === COMPETITOR_INSIGHTS_IDENTIFIERS.productKey ||
    currentProduct?.productKey === REPORTS_IDENTIFIERS.productKey) &&
  exchangeVisibility === EXCHANGE_VISIBILITY.OPEN
    ? [
        {
          text: "Exchange visibility",
          element: () => {
            return getExchangeVisibility(isJaxSet, handleJAXExchange);
          },
        },
      ]
    : []),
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
      setIsOpen(false);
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
