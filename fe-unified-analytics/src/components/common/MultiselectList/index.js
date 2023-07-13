import React, { useEffect, useState } from 'react';

import {
  Header,
  MultiselectContainer,
  Section,
  SectionTitle,
  SectionBody,
  SectionContainer,
  Arrow
} from './styles'

import down from "../../../assets/icons/down.svg"

import Checkbox from '../Checkbox';

const MultiselectList = ({
  type = "dimension",
  title,
  max,
  options,
  value,
  idKey = "id",
  valueKey = "name",
  onChange
}) => {
  const [openSections, setOpenSections] = useState([])
  const [selected, setSelected] = useState([])

  const handleSelect = (option, title) => {
    const isSelected = selected.find(item => item.title === title)
    if (!!isSelected) {
      const isOptSelected = isSelected.options.find(item => item[idKey] === option[idKey] && item[valueKey] === item[valueKey])
      if (!!isOptSelected) {
        setSelected(s => [...s.filter(item => item.title === title), { title, options: [...isSelected.options.filter(item => item[idKey] !== option[idKey] && item[valueKey] !== item[valueKey]), option] }])
      } else {
        setSelected(s => [...s.filter(item => item.title === title), { title, options: [...isSelected.options, option] }])
      }
    } else {
      setSelected(s => [...s, { title, options: [option] }])
    }
  }

  useEffect(() => {
    onChange(selected)
  }, [selected])

  useEffect(() => {
    if (value?.length) {
      setOpenSections(value.map(item => item.title))
      setSelected(value)
    }
  }, [value])

  return (
    <MultiselectContainer>
      <Header type={type}>
        <span>{title}</span>
        <span>{max}</span>
      </Header>
      <SectionContainer>
        {
          !!options.length && options.map(option => (
            <Section key={option.title}>
              <SectionTitle onClick={() => {
                if (!openSections.includes(option.title)) {
                  setOpenSections(os => [...os, option.title])
                } else {
                  setOpenSections(os => os.filter(i => i !== option.title))
                }
              }}>
                <Arrow src={down} alt="down arrow" rotate={openSections.includes(option.title)} />
                {option.title}
              </SectionTitle>
              {
                openSections.includes(option.title) && (
                  <SectionBody>
                    {
                      !!option.options.length && option.options.map(item => (
                        <Checkbox
                          key={item[idKey]}
                          id={item[idKey]}
                          label={item[valueKey]}
                          checked={selected.find(s => s.title === option.title)?.options.some(o => o[idKey] === item[idKey] && o[valueKey] === item[valueKey])}
                          onChange={() => handleSelect(item, option.title)}
                        />
                      ))
                    }
                  </SectionBody>
                )
              }
            </Section>
          ))
        }
      </SectionContainer>
    </MultiselectContainer>
  );
}

export default MultiselectList;