export const HEALTH_ICON_MAP = {
  Excellent: {
    label: "Excellent",
    bgColor: "#DFFFE2",
    color: "#1B5E20",
  },
  Good: {
    label: "Good",
    bgColor: "#E8F5E9",
    color: "#388E3C",
  },
  Fair: {
    label: "Fair",
    bgColor: "#FFF3E0",
    color: "#F57C00",
  },
  Poor: {
    label: "Poor",
    bgColor: "#FFF2F4",
    color: "#F85555",
  },
  Critical: {
    label: "Critical",
    bgColor: "#FFEBEE",
    color: "#D32F2F",
  },
};

export const PRIORITY_COLOR_MAP = {
  high: {
    bgColor: "#FFEBEE",
    color: "#D32F2F",
    label: "High priority",
    order: 1,
  },
  medium: {
    bgColor: "#FFF3E0",
    color: "#F57C00",
    label: "Medium priority",
    order: 2,
  },
  low: {
    bgColor: "#E2E8F0",
    color: "#3D4759",
    label: "Low priority",
    order: 3,
  },
};

export const RISK_LABEL_MAP = {
  "Very high risk": {
    label: "Very high risk",
    color: "#D32F2F",
    bgColor: "#FFEBEE",
  },
  "High risk": {
    label: "High risk",
    color: "#F85555",
    bgColor: "#FFF2F4",
  },
  "Medium risk": {
    label: "Medium risk",
    color: "#F57C00",
    bgColor: "#FFF3E0",
  },
  "Low risk": {
    label: "Low risk",
    bgColor: "#E8F5E9",
    color: "#388E3C",
  },
  "Very low risk": {
    label: "Very low risk",
    bgColor: "#DFFFE2",
    color: "#1B5E20",
  },
};

export const FILL_PROBABILITY_LABEL_MAP = {
  "Extremely possible": {
    label: "Extremely possible",
    bgColor: "#DFFFE2",
    color: "#1B5E20",
  },
  "Highly possible": {
    label: "Highly possible",
    bgColor: "#E8F5E9",
    color: "#388E3C",
  },
  Possible: {
    label: "Possible",
    color: "#F57C00",
    bgColor: "#FFF3E0",
  },
  "Slightly possible": {
    label: "Slightly possible",
    color: "#F85555",
    bgColor: "#FFF2F4",
  },
  Doubtful: {
    label: "Doubtful",
    color: "#D32F2F",
    bgColor: "#FFEBEE",
  },
};

export const INSIGHT_TAG_MAP = {
  "Quick Win": {
    bgColor: "#E8F5E9",
    color: "#D32F2F",
    label: "Quick wins",
    iconSvg: "QuickWin",
  },
  Risk: {
    bgColor: "#FFEBEE",
    color: "#D32F2F",
    label: "Risk",
    iconSvg: "Risk",
  },
  "Funnel Bottleneck": {
    bgColor: "#FFF3E0",
    color: "#D32F2F",
    label: "Funnel bottleneck",
    iconSvg: "FunnelBottleneck",
  },
  Withdrawal: {
    bgColor: "#E6F0FF",
    color: "#D32F2F",
    label: "Withdrawal",
    iconSvg: "Withdrawal",
  },
  "Recruiter Overload": {
    bgColor: "#E8EAF6",
    color: "#D32F2F",
    label: "Recruiter overload",
    iconSvg: "RecruiterOverload",
  },
  "Focus Area": {
    bgColor: "#FFEBEE",
    color: "#D32F2F",
    label: "Focus area",
    iconSvg: "FocusArea",
  },
};

export const CurrenciesMap = {
  USD: { display: "USD($)", standardFormat: "USD", currencyLocale: "en-US", symbol: "$" },
  EURO: { display: "EURO(€)", standardFormat: "EUR", currencyLocale: "en-DE", symbol: "€" },
  GBP: { display: "GBP(£)", standardFormat: "GBP", currencyLocale: "en-GB", symbol: "£" },
  CAD: { display: "CAD($)", standardFormat: "CAD", currencyLocale: "en-CA", symbol: "C$" },
  CHF: { display: "CHF(CHF)", standardFormat: "CHF", currencyLocale: "en-CH", symbol: "CHF" },
  INR: { display: "INR(₹)", standardFormat: "INR", currencyLocale: "en-IN", symbol: "₹" },
  AUD: { display: "AUD(A$)", standardFormat: "AUD", currencyLocale: "en-AU", symbol: "A$" },
  PLN: { display: "PLN(zł)", standardFormat: "PLN", currencyLocale: "en-PL", symbol: "z" },
  SEK: { display: "SEK(kr)", standardFormat: "SEK", currencyLocale: "en-SE", symbol: "r" },
  PHP: { display: "PHP(₱)", standardFormat: "PHP", currencyLocale: "en-PH", symbol: "₱" },
  SGD: { display: "SGD(S$)", standardFormat: "SGD", currencyLocale: "en-SG", symbol: "S$" },
  MXN: { display: "MXN(Mex$)", standardFormat: "MXN", currencyLocale: "en-MX", symbol: "Mex$" },
  RMB: { display: "RMB(¥)", standardFormat: "RMB", currencyLocale: "en-CN", symbol: "¥" },
  CLP: { display: "CLP(CLP$)", standardFormat: "CLP", currencyLocale: "en-CL", symbol: "CLP$" },
  ARS: { display: "ARS(ARS$)", standardFormat: "ARS", currencyLocale: "es-AR", symbol: "ARS$" },
};
