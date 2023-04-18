import styled from "styled-components";

export const ProfileLogoContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const ProfileLogoButton = styled.button`
 color: #ffffff;
 background-color: transparent:
 border: none
`;

export const DropdownButton = styled.button`
  background: #ffffff;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  border: none;
  vertical-align: middle;
  transition: box-shadow 0.4s ease;
  margin-left: auto; /* Strictly for positioning */
  height: 2rem;
  width: 2rem;
  justify-content: center;
  border-radius: 50%;
  background-color: #485abb;
  color: #ffffff;
  font-size: 1rem;
  font-weight: 600;
  vertical-align: middle;
  font-size: 1rem;
  margin: 0 10px;

  &:hover {
    box-shadow: 0 1px 8px rgba(0, 0, 0, 0.3);
  }
`;

export const DropdownMenuItem = styled.li`
  cursor: pointer;
  text-decoration: none;
  color: #374151;
  padding: 15px 20px;
  display: block;
  font-size: 0.9rem;
  height: 2.5rem;
  display: flex;
  align-items: center;

  &:first-child {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }

  &:last-child {
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
  }

  &:hover {
    background-color: #e3f2fd;
    color: #1565c0;
  }

  &.active {
    background-color: #e3f2fd;
    color: #1565c0;
  }
`;

export const DropdownMenuItemList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const DropdownMenuItemListContainer = styled.div`
  background: #ffffff;
  border-radius: 8px;
  position: absolute;
  top: 2.5rem;
  right: 0;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.3);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.4s ease, transform 0.4s ease, visibility 0.4s;
  z-index: 2;

  &.active {
    opacity: 1;
    visibility: visible;
  }

  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: #fff;
    z-index: -1;
    border-radius: 8px;
  }
`;
