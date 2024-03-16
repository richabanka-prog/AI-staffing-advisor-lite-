import React, { useEffect, useState } from 'react';

import {
  NavbarFilterDropdownContainer,
  Header,
  ContentContainer,
  FiltersContainer,
  FilterContentContainer,
  ButtonsContainer
} from "./styles";

import Button from '../../common/Button';
import Modal from '../../common/Modal';
import ViewSelection from '../ViewSelection';
import FilterSelection from '../FilterSelection';

const VIEW_TYPES = [
  { name: "All" },
  { name: "Saved views" },
]

const NavbarFilterDropdown = ({
  metadata,
  views = [],
  hierarchyData,
  loadingStates,
  onFilterChange,
  onClose,
  onSubmit
}) => {
  const [selectedViewType, setSelectedViewType] = useState("")

  useEffect(() => {
    setSelectedViewType(view => !view ? VIEW_TYPES[0].name : view)
  }, [])

  return (
    <Modal position="center" transparent className="Navbar__dropdown" onClose={onClose}>
      <NavbarFilterDropdownContainer>
        <Header>
          {
            VIEW_TYPES.map(type => (
              <Button
                key={type.name}
                text={type.name}
                type={selectedViewType === type.name ? "active" : ""}
                className="NavbarFilterDropdown__button"
                onClick={() => {
                  setSelectedViewType(type.name)
                }}
              />
            ))
          }
        </Header>
        <ContentContainer>
          {
            selectedViewType === VIEW_TYPES[0].name && (
              <FilterContentContainer>
                <FiltersContainer>
                  {
                    metadata?.map(item => (
                      <FilterSelection
                        key={item.title}
                        title={item.title}
                        count={item.count}
                        options={item.options}
                        selected={item.selected}
                        onSelect={item.onSelect}
                      />
                    ))
                  }
                </FiltersContainer>
                <ButtonsContainer>
                  <Button text="Cancel" onClick={onClose} />
                  <Button text="Apply" type="submit" onClick={onSubmit} />
                </ButtonsContainer>
              </FilterContentContainer>
            )
          }
          {
            selectedViewType === VIEW_TYPES[1].name && (
              <ViewSelection
                views={views}
                hierarchyData={hierarchyData}
                loadingStates={loadingStates}
                onOptionChange={onFilterChange}
              />
            )
          }
        </ContentContainer>
      </NavbarFilterDropdownContainer>
    </Modal>
  );
}

export default NavbarFilterDropdown;
