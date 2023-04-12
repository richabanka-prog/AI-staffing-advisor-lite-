import React, { useEffect, useRef, useState } from "react";

import { logoutAndInvalidate } from "../../helpers/authHelper";

import {
  DropdownButton,
  DropdownMenuItem,
  DropdownMenuItemList,
  DropdownMenuItemListContainer,
  ProfileLogoContainer,
} from "./styles";

const ProfileLogo = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    setIsOpen(false);
    logoutAndInvalidate();
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [dropdownRef, setIsOpen]);

  return (
    <ProfileLogoContainer>
      <DropdownButton onClick={toggleDropdown}>JJ</DropdownButton>
      <DropdownMenuItemListContainer
        ref={dropdownRef}
        className={isOpen ? "active" : ""}
      >
        <DropdownMenuItemList>
          <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
        </DropdownMenuItemList>
      </DropdownMenuItemListContainer>
    </ProfileLogoContainer>
  );
};

export default ProfileLogo;
