import { CURRENCY_KEYS, CURRENCY_SIGN_TO_KEY_MAP } from "../../../constants/AppConstants";

export const DifferenceFromMedian = ({ value }) => {
  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  };

  const valueStyle = {
    fontSize: "1rem",
    display: "inline-block",
    marginRight: "0.5rem",
    marginLeft: "0.5rem",
    wordBreak: "keep-all",
  };

  if (!value || value === "null") {
    return (
      <div
        className="Table__text"
        style={{ textAlign: "center", display: "block", width: "100%" }}
      >
        <div style={containerStyle}>
          <span style={valueStyle}>-</span>
        </div>
      </div>
    );
  }

  const numericValue = parseFloat(value);
  const isPositive = numericValue > 0;
  const width = Math.abs(numericValue) / 3 + "%";

  const coloredDivStyle = {
    height: "0.5rem",
    width,
    backgroundColor: isPositive ? "green" : "red",
  };

  const emptyDivStyle = {
    height: "0.5rem",
    width,
  };

  return (
    <div
      className="Table__text"
      style={{ textAlign: "center", display: "block", width: "100%" }}
    >
      <div style={containerStyle}>
        <span style={!isPositive ? coloredDivStyle : emptyDivStyle}></span>
        <span style={valueStyle}>{value || "-"}</span>
        <span style={isPositive ? coloredDivStyle : emptyDivStyle}></span>
      </div>
    </div>
  );
};

export const getColumnHead = (filters, column) => {
  let title = column.title;
  let key = column.key;
  if (title.includes("$$")) {
    for (let i = 1; i < 10; i++) {
      if (!title.includes("$$")) {
        break;
      }
      const count = title.charAt(title.indexOf("$$") + 2);
      const colTitle = filters?.columns?.[Number(count) - 1]?.label || filters?.columns?.[Number(count) - 1]?.key
      const parsedTitle = title.replace(`$$${count}`, colTitle);
      title = parsedTitle;
    }
  }
  if (key.includes("$$")) {
    for (let i = 1; i < 10; i++) {
      if (!key.includes("$$")) {
        break;
      }
      const count = key.charAt(key.indexOf("$$") + 2);
      const parsedTitle = key.replace(`$$${count}`, filters?.columns?.[Number(count) - 1]?.key);
      key = parsedTitle
    }
  }
  return {
    title,
    key,
    type: column.type,
  };
};

export const getColumnDetails = (column, config, data) => {
  if (config?.titleKey) {
    if (column?.type === "number") {
      const unit = config?.units?.find((unit) =>
        data[0][config.titleKey]
          .toLocaleLowerCase()
          .startsWith(unit.name.toLocaleLowerCase())
      );
      if (!!unit) {
        return { type: unit.type, label: unit.name };
      }
      return { type: "number" };
    }
  }
  return { type: column?.type };
};

export const getSortedData = (unsortedData, sortOrder) => {
  if (!sortOrder) {
    return unsortedData;
  }

  const sortedData = unsortedData.slice();

  const customSortOrder = sortOrder.split(",");

  sortedData.sort((a, b) => {
    const titleA = a?.["Metric"]?.value;
    const titleB = b?.["Metric"]?.value;
    const indexA = customSortOrder?.indexOf(titleA);
    const indexB = customSortOrder?.indexOf(titleB);
    return indexA - indexB;
  });

  return sortedData;
};

export const getCurrencyKey = (data) => {
  if (!data || data.length === 0) {
    return CURRENCY_KEYS.DOLLAR;
  }

  const firstDataObj = data[0];

  for (const key in firstDataObj) {
    if (key.toLocaleLowerCase().endsWith("currency") && typeof firstDataObj[key] === 'object' && Object.keys(firstDataObj[key]).length > 0) {
      const currKey = Object.keys(firstDataObj[key])[0];
      return CURRENCY_SIGN_TO_KEY_MAP[firstDataObj[key][currKey]];
    } else if (key.toLocaleLowerCase().endsWith("currency") && firstDataObj[key]) {
      return CURRENCY_SIGN_TO_KEY_MAP[firstDataObj[key]];
    }
  }
  return CURRENCY_KEYS.DOLLAR;
};