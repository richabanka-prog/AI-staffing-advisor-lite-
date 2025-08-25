import React, { useEffect, useMemo, useRef, useState } from 'react';

import {
  AdvancedFilterContainer,
  MoreFilter,
  FilterContainer,
  Sections,
  ClearFilters,
} from './styles'

import FilterLabel from '../../../../components/common/FilterLabel';
import SearchFilter from '../../../../components/common/SearchFilter';
import Icon from '../../../../components/common/Icon';

import Mixpanel from '../../../../services/MixPanel';
import { getScreenName } from '../../../../utils/helpers';
// import Section from './Section';
import useOnClickOutside from '../../../../utils/useOnClickOutside';
import Section from './Section';

const AdvancedFilters = ({
  filters,
  sections,
  className,
  disabled,
  value,
  sectionView = false,
  onChange,
}) => {
  const [isFilterSelectionOpen, toggleFilterSelection] = useState(false)
  const [isExtendedFiltersOpen, toggleExtendedFilters] = useState(false)
  const [currentFilter, setCurrentFilter] = useState(null)
  const [selectedFilters, setSelectedFilters] = useState([])
  const [clickedLabelIndex, setClickedLabelIndex] = useState(0)


  const [selectedOption, setSelectedOption] = useState(null);
  const [isHovering, toggleHovering] = useState(false);

  const containerRef = useRef(null)
  const sectionsRef = useRef(null)

  const handleFilterSelection = (option) => {
    const filteredOption = filters.find(op => op.field === option.field);
    setCurrentFilter(filteredOption);
    toggleFilterSelection(false)
    toggleExtendedFilters(true)
  }

  const handleExtendedFilterSelection = (filter, cf) => {
    const others = selectedFilters.filter(item => item.field !== filter.key)
    const doesExist = selectedFilters.find(item => item.field === filter.key)
    if (!!doesExist) {
      onChange([
        ...others,
        {
          ...doesExist,
          value: filter.name,
          label: filter.label
        }
      ])
    } else {
      onChange([
        ...selectedFilters,
        {
          key: cf?.name || currentFilter?.name,
          matcher: "is",
          value: filter.name,
          field: filter.key,
          label: filter.label
        }
      ])
    }
    toggleExtendedFilters(false)
  }

  const handleRemoveFilter = (filter) => {
    const fitlerValue = selectedFilters.filter(item => item.key !== filter.key)
    onChange(fitlerValue)
  }

  const handleLabelClick = (item, index) => {
    toggleExtendedFilters(!isExtendedFiltersOpen)
    setClickedLabelIndex(index)
    setCurrentFilter(filters?.find(i => i.name === item.key))
  }

  const getPosition = () => {
    const nodes = [...containerRef.current?.childNodes]
    return `${nodes?.[clickedLabelIndex]?.offsetLeft}px`
  }

  const handleSectionSelection = (section) => {
    const filter = filters?.find(i => i.field === section.field)
    toggleFilterSelection(false)
    toggleExtendedFilters(true)
    setCurrentFilter(filter)
  }

  const handleExpandedOptionSelection = (opt, text) => {
    const filter = filters?.find(i => i.name === text)
    handleExtendedFilterSelection(opt, filter)
    toggleFilterSelection(false)
    toggleExtendedFilters(false)
  }

  useEffect(() => {
    setSelectedFilters(value)
  }, [value])

  useOnClickOutside(sectionsRef, () => {
    toggleFilterSelection(false)
    toggleExtendedFilters(false)
  })

  // New Section Component
  const SectionComponent = ({ title, options, onOptionClick }) => (
    <div style={{ marginBottom: '0px', paddingLeft: '10px' }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
        <h4 style={{ margin: 0, marginRight: '10px', fontSize: '10px', fontWeight: '500', color: '#718096', lineHeight: '16px' }}>{title}</h4>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#e0e0e0' }}></div>
      </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
         {options?.map((option, index) => (
           <button
             key={index}
             onClick={() => onOptionClick(option)}
             style={{
               padding: '10px',
               backgroundColor: 'white',
               cursor: 'pointer',
               fontSize: '14px',
               width: '100%',
               textAlign: 'left',
               transition: 'all 0.2s ease',
               lineHeight: '20px',
               color: '#3D4759'
             }}
             onMouseEnter={(e) => {
               e.target.style.backgroundColor = '#f5f5f5';
               e.target.style.borderColor = '#b0b0b0';
             }}
             onMouseLeave={(e) => {
               e.target.style.backgroundColor = 'white';
               e.target.style.borderColor = '#d0d0d0';
             }}
           >
             {option.label || option.name || option.title || option.field || JSON.stringify(option)}
           </button>
         ))}
       </div>
    </div>
  );

  if (!filters?.length) return null

  return (
    <AdvancedFilterContainer className={className}>
      <Icon name="filter" alt="filter" className="FilterIcon" />
      <FilterContainer ref={containerRef}>
        {
          selectedFilters?.map((item, index) => (
            <FilterLabel
              key={item.key}
              label={`${item.key} ${item.matcher}`}
              text={item.label}
              disabled={disabled}
              onClick={() => handleLabelClick(item, index)}
              onRemove={() => handleRemoveFilter(item)}
            />
          ))
        }
        {
          (selectedFilters?.length !== filters?.length) && (
            <MoreFilter
              active={isFilterSelectionOpen || isExtendedFiltersOpen}
              disabled={disabled}
              onClick={() => {
                if (!disabled) {
                  toggleFilterSelection(true)
                  setClickedLabelIndex(selectedFilters?.length)
                  Mixpanel.trackEvent(`${selectedFilters?.length >= 1 ? "More" : "Add"} Filters Clicked`, {
                    'Screen name': getScreenName()
                  })
                }
              }}>
              + {selectedFilters?.length >= 1 ? "More" : "Add"} filters
            </MoreFilter>
          )
        }
        {
          (!!selectedFilters?.length) && (
            <ClearFilters onClick={() => onChange([])}>Clear all</ClearFilters>
          )
        }
        {
          (isFilterSelectionOpen && sectionView) && (
            <div style={{ height: "max(30vh, 500px)", position: "absolute", top: "130%", zIndex: 12, width: "25rem", overflow: "auto", scrollbarWidth: "none" }}>
              <div style={{ height: "100%" }}>
                <Sections ref={sectionsRef}>
                  {
                    sections?.map((section, index) => (
                      <Section
                        key={section.title}
                        index={index}
                        title={section.title}
                        options={section.options}
                        active={selectedOption}
                        expanded={true}
                        onChange={handleSectionSelection}
                        onSelectExpandedOption={handleExpandedOptionSelection}
                      />
                    ))
                  }
                </Sections>
              </div>
            </div>
          )
        }
        {
          (isFilterSelectionOpen && !sectionView) && (
            <SearchFilter
              options={filters.filter(item => !selectedFilters?.find(i => i.key === item.name))}
              style={{ left: getPosition() }}
              idKey="id"
              valueKey="name"
              className="SearchFilter"
              placeholder="Search filter"
              onSelect={handleFilterSelection}
              onClose={() => toggleFilterSelection(false)}
            />
            // <Sections ref={sectionsRef}>
            //   {
            //     sections?.map((section) => (
            //       <SectionComponent
            //         key={section.title}
            //         title={section.title}
            //         options={section.options}
            //         onOptionClick={handleFilterSelection}
            //       />
            //     ))
            //   }
            // </Sections>
          )
        }
        {
          (isExtendedFiltersOpen && !!currentFilter) && (
            <SearchFilter
              options={currentFilter?.options || []}
              style={{ left: getPosition() }}
              idKey="id"
              valueKey="label"
              className="SearchFilter"
              placeholder={`Search ${currentFilter?.name.toLocaleLowerCase()}`}
              onSelect={handleExtendedFilterSelection}
              onClose={() => toggleExtendedFilters(false)}
            />
          )
        }
      </FilterContainer>
    </AdvancedFilterContainer >
  );
}

export default AdvancedFilters;