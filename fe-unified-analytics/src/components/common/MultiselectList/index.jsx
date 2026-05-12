import React, { useEffect, useMemo, useState } from "react";

import {
  Header,
  MultiselectContainer,
  Section,
  SectionTitle,
  SectionBody,
  SectionContainer,
  EmptyContainer,
} from "./styles";

import Checkbox from "../Checkbox";
import Loader from "../Loader";
import Icon from "../Icon";
import Tooltip from "../Tooltip";

const MAX_COLUMNS_TOOLTIP = "You’ve selected 50 columns. Deselect a column to add another.";

const MultiselectList = ({
  type = "dimension",
  title,
  options,
  value,
  idKey = "id",
  valueKey = "name",
  onChange,
  maxTotal,
  otherSectionSelectedCount = 0,
}) => {
  const [openSections, setOpenSections] = useState([]);
  const currentSectionCount = (value || []).flatMap((x) => x.options).length;
  const totalCount = currentSectionCount + (otherSectionSelectedCount || 0);
  const isAtLimit = maxTotal != null && totalCount >= maxTotal;

  const handleSelect = (option, title) => {
    const isSelected = value.find((item) => item.title === title);
    const isOptSelected = isSelected?.options?.some(
      (item) => JSON.stringify(item) === JSON.stringify(option)
    );
    if (maxTotal != null && !isOptSelected && totalCount >= maxTotal) return;

    if (!!isSelected) {
      const isOptSelected = isSelected.options.find((item) => {
        return JSON.stringify(item) === JSON.stringify(option);
      });
      if (!!isOptSelected) {
        const toUpdate = (() => {
          if (isSelected.options.length === 1) {
            return value.filter((item) => item.title !== title);
          }
          return [
            ...value.filter((item) => item.title !== title),
            {
              title,
              options: [
                ...isSelected.options.filter(
                  (item) => JSON.stringify(item) !== JSON.stringify(option)
                ),
              ],
            },
          ];
        })();
        onChange(toUpdate);
      } else {
        const toUpdate = [
          ...value.filter((item) => item.title !== title),
          { title, options: [...isSelected.options, option] },
        ];
        onChange(toUpdate);
      }
    } else {
      const toUpdate = [...value, { title, options: [option] }];
      onChange(toUpdate);
    }
  };

  const totalSelectedOptions = useMemo(() => {
    return value?.reduce((acc, item) => acc + (item.options?.length ?? 0), 0) ?? 0;
  }, [value]);

  useEffect(() => {
    if (value?.length) {
      setOpenSections(value.map((item) => item.title));
    }
  }, [value]);

  return (
    <MultiselectContainer>
      <Header type={type}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
          {title}{" "}
          <span style={{ fontWeight: "400", fontSize: "0.9rem" }}>
            ({totalSelectedOptions} selected)
          </span>
        </div>
      </Header>
      <SectionContainer>
        {!!options?.length &&
          options.map((option) => (
            <Section key={option.title}>
              <SectionTitle
                onClick={() => {
                  if (!openSections.includes(option.title)) {
                    setOpenSections((os) => [...os, option.title]);
                  } else {
                    setOpenSections((os) => os.filter((i) => i !== option.title));
                  }
                }}
              >
                <Icon
                  name="down"
                  className={`Arrow ${!openSections.includes(option.title) ? " Arrow__rotate" : ""}`}
                />
                {option.title}
              </SectionTitle>
              {openSections.includes(option.title) && (
                <SectionBody>
                  {!!option.options.length &&
                    option.options.map((item) => {
                      const checked = !!value
                        .find((s) => s.title === option.title)
                        ?.options.some((o) => o[valueKey] === item[valueKey]);
                      const wouldExceedLimit = isAtLimit && !checked;
                      const checkbox = (
                        <Tooltip
                          text={(!!item?.disabled ? item?.disabledText : "") || ""}
                          position="top"
                        >
                          <Checkbox
                            key={JSON.stringify(item)}
                            id={JSON.stringify(item)}
                            label={item[valueKey]}
                            checked={checked}
                            disabled={wouldExceedLimit || item.isFrozen || item.disabled}
                            onChange={() => handleSelect(item, option.title)}
                          />
                        </Tooltip>
                      );
                      return wouldExceedLimit ? (
                        <Tooltip
                          key={JSON.stringify(item)}
                          text={MAX_COLUMNS_TOOLTIP}
                          position="top"
                          tooltipStyle={{ "--arrowLeft": "0.5rem" }}
                        >
                          {checkbox}
                        </Tooltip>
                      ) : (
                        checkbox
                      );
                    })}
                </SectionBody>
              )}
            </Section>
          ))}
        {!options?.length && (
          <EmptyContainer className="Empty">
            <Loader size="small" />
          </EmptyContainer>
        )}
      </SectionContainer>
    </MultiselectContainer>
  );
};

export default MultiselectList;
