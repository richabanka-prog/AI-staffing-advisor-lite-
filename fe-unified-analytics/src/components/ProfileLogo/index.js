import React, { useEffect, useRef, useState, useCallback } from "react";

import { logoutAndInvalidate } from "../../helpers/authHelper";

import {
  DropdownButton,
  DropdownMenuItem,
  DropdownMenuItemList,
  DropdownMenuItemListContainer,
  ProfileLogoContainer,
} from "./styles";

const ProfileLogo = ({ username }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    setIsOpen(false);
    logoutAndInvalidate();
  };

  const handleOutsideClick = useCallback(
    (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    },
    [dropdownRef]
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [handleOutsideClick]);

  const getAvatarText = (username) => {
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

  return (
    <ProfileLogoContainer ref={dropdownRef}>
      <DropdownButton onClick={toggleDropdown}>
        {getAvatarText(username)}
      </DropdownButton>
      <DropdownMenuItemListContainer className={isOpen ? "active" : ""}>
        <DropdownMenuItemList>
          <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
        </DropdownMenuItemList>
      </DropdownMenuItemListContainer>
    </ProfileLogoContainer>
  );
};

export default ProfileLogo;
