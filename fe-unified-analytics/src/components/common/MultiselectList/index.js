import React, { useState } from 'react';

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
  options
}) => {
  const [openSections, setOpenSections] = useState([])

  return (
    <MultiselectContainer>
      <Header type={type}>
        <span>{title}</span>
        <span>{max}</span>
      </Header>
      <SectionContainer>
        {
          !!options.length && options.map(option => (
            <Section>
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
                        <Checkbox id={item.name} label={item.name} checked={false} />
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