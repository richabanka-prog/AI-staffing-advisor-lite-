import {
  CURRENCY_KEYS,
  LOOKER_FILTER_KEYS,
} from "../../constants/AppConstants";
// import { dollar, chf, euro, gbp, rupee } from "../../assets/icons";

const CURRENCY_ICON_MAP = {
  [CURRENCY_KEYS.DOLLAR]: "dollar",
  [CURRENCY_KEYS.EURO]: "euro",
  [CURRENCY_KEYS.POUND]: "gbp",
  [CURRENCY_KEYS.INDIAN_RUPEE]: "rupee",
  [CURRENCY_KEYS.CANADIAN_DOLLAR]: "dollar",
  [CURRENCY_KEYS.SWISS_FRANC]: "chf",
};

export const getCurrencySymbolImg = ({
  lookerFilter,
  primaryCurrency,
  supportedCurrencies,
}) => {
  const { [LOOKER_FILTER_KEYS.CURRENCY_RATE]: lookerCurrencyKey } =
    lookerFilter;

  if (!!lookerCurrencyKey && supportedCurrencies.includes(lookerCurrencyKey)) {
    return CURRENCY_ICON_MAP[lookerCurrencyKey];
  }

  return CURRENCY_ICON_MAP[primaryCurrency];
};
