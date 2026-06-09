import React, { useState, useRef, useMemo } from "react";
import styled from "styled-components";
import { ChevronDown } from "lucide-react";
import Icon from "../../../../../../components/common/Icon";
import useOnClickOutside from "../../../../../../utils/useOnClickOutside";

const DropdownWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
`;

const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #e8eaf6;
  padding: 8px 14px;
  border-radius: 4px;
  color: #303f9f;
  border: 1px solid #cbd5e0;
  cursor: pointer;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s ease;
  white-space: nowrap;

  &:hover {
    background: #c5cae9;
  }

  svg {
    transition: transform 0.2s ease;
    transform: ${(props) => (props.isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  }
`;

const ChipPrefixLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #303f9f;
`;

const ChipPersonaLabel = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #303f9f;
`;

const ChipPersonName = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #303f9f;
`;

const AvatarCircle = styled.div`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 10px;
  color: #4c1d95;
  background-color: #c7d2fe;
  flex-shrink: 0;
`;

const OptionsContainer = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-height: 450px;
  overflow-y: auto;
  min-width: 280px;
  z-index: 1000;
  padding: 4px 0;
`;

const SearchBox = styled.input`
  width: calc(100% - 20px);
  margin: 0 10px 8px 10px;
  padding: 6px 10px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 13px;
  font-family: inherit;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: #5e72e4;
  }

  &::placeholder {
    color: #999;
  }
`;

const OptionWrapper = styled.div`
  position: relative;
  overflow: visible;
`;

const UserTypeOption = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  cursor: pointer;
  transition: background 0.15s ease;
  font-weight: ${(props) => (props.$isActive ? "600" : "500")};
  color: ${(props) => (props.$isActive ? "#303f9f" : "#333")};
  background: ${(props) => (props.$isActive ? "#EEF0FB" : "transparent")};
  font-size: 14px;

  &:hover {
    background: ${(props) => (props.$isActive ? "#EEF0FB" : "#f5f5f5")};
  }

  svg {
    color: #94a3b8;
  }
`;

const SubOptionsContainer = styled.div`
  display: ${(props) => (props.$isVisible ? "block" : "none")};
  position: fixed; /* Changed to fixed for better positioning */
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-height: 400px;
  overflow-y: auto;
  min-width: 280px;
  max-width: 320px;
  z-index: 10001; /* Higher z-index */
  padding: 4px 0;
  max-height: 324px;
`;

const SubOption = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover {
    background: #f5f5f5;
  }

  &:active {
    background: #e8e8e8;
  }
`;

const UserInfoContainer = styled.div`
  min-width: 0;
  flex: 1;
`;

const UserName = styled.div`
  font-size: 14px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 500;
`;

const UserEmail = styled.div`
  font-size: 12px;
  color: #888;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const getInitials = (name) => {
  if (!name) return "??";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0].substring(0, 2).toUpperCase();
};

const formatNameFromEmail = (email) => {
  const namePart = email.split("@")[0].replace(/\./g, " ");
  return namePart
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const PersonaSelectionDropdown = ({
  recruiters = [],
  managers = [],
  onSelect,
  selectedPersonaType,
  selectedPersona,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedPersonaType, setExpandedPersonaType] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0, left: 0 });
  const wrapperRef = useRef(null);
  const managerOptionRef = useRef(null);
  const recruiterOptionRef = useRef(null);

  useOnClickOutside(wrapperRef, () => {
    if (isOpen) {
      setIsOpen(false);
      setExpandedPersonaType(null);
      setSearchQuery("");
    }
  });

  // Format recruiters data
  const formattedRecruiters = useMemo(() => {
    return recruiters
      .map((recruiter) => ({
        id: recruiter.id || "",
        email: recruiter.email,
        name: formatNameFromEmail(recruiter.email),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [recruiters]);

  // Format managers data
  const formattedManagers = useMemo(() => {
    return managers
      .map((manager) => ({
        id: manager.manager_id || "", // Manager ID
        email: manager.email || "",
        name:
          manager.manager_name || formatNameFromEmail(manager.manager_id || manager.email || ""),
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [managers]);

  // Filter recruiters and managers based on search
  const filteredRecruiters = useMemo(() => {
    if (!searchQuery) return formattedRecruiters;
    const query = searchQuery.toLowerCase();
    return formattedRecruiters.filter(
      (r) => r.name.toLowerCase().includes(query) || r.email.toLowerCase().includes(query)
    );
  }, [formattedRecruiters, searchQuery]);

  const filteredManagers = useMemo(() => {
    if (!searchQuery) return formattedManagers;
    const query = searchQuery.toLowerCase();
    return formattedManagers.filter(
      (m) => m.name.toLowerCase().includes(query) || m.email.toLowerCase().includes(query)
    );
  }, [formattedManagers, searchQuery]);

  const handlePersonaTypeClick = (personaType, e) => {
    if (e) {
      e.stopPropagation();
    }

    if (personaType === "ta_lead") {
      // TA Lead has no nesting, select immediately
      onSelect("ta_lead", null);
      setIsOpen(false);
      setExpandedPersonaType(null);
      setSearchQuery("");
    } else {
      // Toggle expansion for Manager and Recruiter
      const newExpanded = expandedPersonaType === personaType ? null : personaType;
      setExpandedPersonaType(newExpanded);

      // Calculate position for submenu — open to the LEFT of the parent option
      if (newExpanded) {
        const ref = personaType === "manager" ? managerOptionRef : recruiterOptionRef;
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          const submenuWidth = 280; // matches SubOptionsContainer min-width
          setSubmenuPosition({
            top: rect.top,
            left: rect.left - submenuWidth - 4, // 4px gap, opens to the left
          });
        }
      }
    }
  };

  const handleSubOptionClick = (personaType, persona, e) => {
    if (e) {
      e.stopPropagation();
    }
    onSelect(personaType, persona);
    setIsOpen(false);
    setExpandedPersonaType(null);
    setSearchQuery("");
  };

  const renderChipContent = () => {
    if (selectedPersonaType === "ta_lead") {
      return <ChipPersonaLabel>Leadership View</ChipPersonaLabel>;
    }
    if (selectedPersonaType === "manager" && selectedPersona) {
      return (
        <>
          <ChipPrefixLabel>Manager:</ChipPrefixLabel>
          <AvatarCircle>{getInitials(selectedPersona.name)}</AvatarCircle>
          <ChipPersonName>{selectedPersona.name}</ChipPersonName>
        </>
      );
    }
    if (selectedPersonaType === "recruiter" && selectedPersona) {
      return (
        <>
          <ChipPrefixLabel>Recruiter:</ChipPrefixLabel>
          <AvatarCircle>{getInitials(selectedPersona.name)}</AvatarCircle>
          <ChipPersonName>{selectedPersona.name}</ChipPersonName>
        </>
      );
    }
    return <ChipPersonaLabel>Select view</ChipPersonaLabel>;
  };

  return (
    <DropdownWrapper ref={wrapperRef}>
      <DropdownButton onClick={() => setIsOpen(!isOpen)} isOpen={isOpen}>
        {renderChipContent()}
        <ChevronDown size={16} color="#303F9F" />
      </DropdownButton>

      {isOpen && (
        <OptionsContainer>
          <SearchBox
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClick={(e) => e.stopPropagation()}
          />

          {/* TA Lead Option */}
          <UserTypeOption
            onClick={(e) => handlePersonaTypeClick("ta_lead", e)}
            $isActive={selectedPersonaType === "ta_lead"}
          >
            <span>Leadership view</span>
          </UserTypeOption>

          {/* Manager Option with nested list */}
          <OptionWrapper ref={managerOptionRef}>
            <UserTypeOption
              onClick={(e) => handlePersonaTypeClick("manager", e)}
              $isActive={selectedPersonaType === "manager"}
            >
              <span>Teams view</span>
              <Icon name="arrow-right" width={12} height={12} />
            </UserTypeOption>
            <SubOptionsContainer
              $isVisible={expandedPersonaType === "manager"}
              style={{
                top: `${submenuPosition.top}px`,
                left: `${submenuPosition.left}px`,
              }}
            >
              {filteredManagers.length > 0 ? (
                filteredManagers.map((manager) => (
                  <SubOption
                    key={manager.email}
                    onClick={(e) => handleSubOptionClick("manager", manager, e)}
                  >
                    <AvatarCircle>{getInitials(manager.name)}</AvatarCircle>
                    <UserInfoContainer>
                      <UserName>{manager.name}</UserName>
                      <UserEmail>{manager.email}</UserEmail>
                    </UserInfoContainer>
                  </SubOption>
                ))
              ) : (
                <div style={{ padding: "12px 16px", color: "#999", fontSize: "13px" }}>
                  No managers found
                </div>
              )}
            </SubOptionsContainer>
          </OptionWrapper>

          {/* Recruiter Option with nested list */}
          <OptionWrapper ref={recruiterOptionRef}>
            <UserTypeOption
              onClick={(e) => handlePersonaTypeClick("recruiter", e)}
              $isActive={selectedPersonaType === "recruiter"}
            >
              <span>Recruiter view</span>
              <Icon name="arrow-right" width={12} height={12} />
            </UserTypeOption>
            <SubOptionsContainer
              $isVisible={expandedPersonaType === "recruiter"}
              style={{
                top: `${submenuPosition.top}px`,
                left: `${submenuPosition.left}px`,
              }}
            >
              {filteredRecruiters.length > 0 ? (
                filteredRecruiters.map((recruiter) => (
                  <SubOption
                    key={recruiter.email}
                    onClick={(e) => handleSubOptionClick("recruiter", recruiter, e)}
                  >
                    <AvatarCircle>{getInitials(recruiter.name)}</AvatarCircle>
                    <UserInfoContainer>
                      <UserName>{recruiter.name}</UserName>
                      <UserEmail>{recruiter.email}</UserEmail>
                    </UserInfoContainer>
                  </SubOption>
                ))
              ) : (
                <div style={{ padding: "12px 16px", color: "#999", fontSize: "13px" }}>
                  No recruiters found
                </div>
              )}
            </SubOptionsContainer>
          </OptionWrapper>
        </OptionsContainer>
      )}
    </DropdownWrapper>
  );
};

export default PersonaSelectionDropdown;
