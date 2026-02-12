import React, { useState, useRef, useMemo } from "react";
import styled from "styled-components";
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
  background: #E8EAF6;
  padding: 8px 12px;
  border-radius: 8px;
  color: #303F9F;
  border: none;
  cursor: pointer;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.2s ease;
  min-width: 200px;
  max-width: 240px;
  justify-content: space-between;

  &:hover {
    background: #C5CAE9;
  }

  svg {
    margin-left: auto;
    transition: transform 0.2s ease;
    transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0deg)'};
  }
`;

const SelectedUserDisplay = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
`;

const AvatarCircle = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 11px;
  color: #4C1D95;
  background-color: #C7D2FE;
  flex-shrink: 0;
`;

const SelectedUserInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
`;

const UserTypeLabel = styled.span`
  font-size: 10px;
  color: #888;
  text-transform: capitalize;
  letter-spacing: 0.3px;
`;

const UserNameDisplay = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #303F9F;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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
    border-color: #5E72E4;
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
  font-weight: 600;
  color: #333;
  font-size: 14px;

  &:hover {
    background: #f5f5f5;
  }

  svg {
    transition: transform 0.2s ease;
    transform: rotate(180deg);
  }
`;

const SubOptionsContainer = styled.div`
  display: ${props => props.$isVisible ? 'block' : 'none'};
  position: fixed;  /* Changed to fixed for better positioning */
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-height: 400px;
  overflow-y: auto;
  min-width: 280px;
  max-width: 320px;
  z-index: 10001;  /* Higher z-index */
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

const Divider = styled.div`
  height: 1px;
  background: #e0e0e0;
  margin: 4px 0;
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
  const namePart = email.split('@')[0].replace(/\./g, ' ');
  return namePart
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const PersonaSelectionDropdown = ({ 
  recruiters = [], 
  managers = [],
  onSelect, 
  selectedPersonaType, 
  selectedPersona 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedPersonaType, setExpandedPersonaType] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [submenuPosition, setSubmenuPosition] = useState({ top: 0, right: 0 });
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
      .map(recruiter => ({
        id: recruiter.id || '',
        email: recruiter.email,
        name: formatNameFromEmail(recruiter.email)
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [recruiters]);

  // Format managers data
  const formattedManagers = useMemo(() => {
    return managers
      .map(manager => ({
        id: manager.manager_id || '',           // Manager ID
        email: manager.email || '',
        name: manager.manager_name || formatNameFromEmail(manager.manager_id || manager.email || '')
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [managers]);

  // Filter recruiters and managers based on search
  const filteredRecruiters = useMemo(() => {
    if (!searchQuery) return formattedRecruiters;
    const query = searchQuery.toLowerCase();
    return formattedRecruiters.filter(
      r => r.name.toLowerCase().includes(query) || r.email.toLowerCase().includes(query)
    );
  }, [formattedRecruiters, searchQuery]);

  const filteredManagers = useMemo(() => {
    if (!searchQuery) return formattedManagers;
    const query = searchQuery.toLowerCase();
    return formattedManagers.filter(
      m => m.name.toLowerCase().includes(query) || m.email.toLowerCase().includes(query)
    );
  }, [formattedManagers, searchQuery]);

  const handlePersonaTypeClick = (personaType, e) => {
    if (e) {
      e.stopPropagation();
    }
    
    if (personaType === 'ta_lead') {
      // TA Lead has no nesting, select immediately
      onSelect('ta_lead', null);
      setIsOpen(false);
      setExpandedPersonaType(null);
      setSearchQuery("");
    } else {
      // Toggle expansion for Manager and Recruiter
      const newExpanded = expandedPersonaType === personaType ? null : personaType;
      setExpandedPersonaType(newExpanded);
      
      // Calculate position for submenu
      if (newExpanded) {
        const ref = personaType === 'manager' ? managerOptionRef : recruiterOptionRef;
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          setSubmenuPosition({
            top: rect.top,
            right: window.innerWidth - rect.left + 4  // 4px gap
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

  const getDisplayText = () => {
    if (selectedPersonaType === 'ta_lead') {
      return 'TA Leader';
    } else if (selectedPersonaType === 'manager' && selectedPersona) {
      return selectedPersona.name;
    } else if (selectedPersonaType === 'recruiter' && selectedPersona) {
      return selectedPersona.name;
    }
    return 'Select User Type';
  };

  const getPersonaTypeLabel = () => {
    if (selectedPersonaType === 'ta_lead') return 'TA Lead';
    if (selectedPersonaType === 'manager') return 'Manager';
    if (selectedPersonaType === 'recruiter') return 'Recruiter';
    return 'User type';
  };

  return (
    <DropdownWrapper ref={wrapperRef}>
      <DropdownButton 
        onClick={() => setIsOpen(!isOpen)}
        isOpen={isOpen}
      >
        <SelectedUserDisplay>
          <AvatarCircle>
            {getInitials(getDisplayText())}
          </AvatarCircle>
          <SelectedUserInfo>
            <UserTypeLabel>{getPersonaTypeLabel()}</UserTypeLabel>
            <UserNameDisplay>{getDisplayText()}</UserNameDisplay>
          </SelectedUserInfo>
        </SelectedUserDisplay>
        <Icon name="arrow-down-solid" width={12} height={12} />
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
            onClick={(e) => handlePersonaTypeClick('ta_lead', e)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <AvatarCircle style={{ width: '28px', height: '28px', fontSize: '11px' }}>
                {getInitials('TA Leader')}
              </AvatarCircle>
              <span>TA Leader</span>
            </div>
          </UserTypeOption>

          <Divider />

          {/* Manager Option with nested list */}
          <OptionWrapper ref={managerOptionRef}>
            <UserTypeOption
              onClick={(e) => handlePersonaTypeClick('manager', e)}
              isExpanded={expandedPersonaType === 'manager'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <AvatarCircle style={{ width: '28px', height: '28px', fontSize: '11px' }}>
                  {getInitials('Manager')}
                </AvatarCircle>
                <span>Manager</span>
              </div>
              <Icon name="arrow-right" width={12} height={12} />
            </UserTypeOption>
            <SubOptionsContainer 
              $isVisible={expandedPersonaType === 'manager'}
              style={{
                top: `${submenuPosition.top}px`,
                right: `${submenuPosition.right}px`
              }}
            >
              {filteredManagers.length > 0 ? (
                filteredManagers.map((manager) => (
                  <SubOption
                    key={manager.email}
                    onClick={(e) => handleSubOptionClick('manager', manager, e)}
                  >
                    <AvatarCircle>
                      {getInitials(manager.name)}
                    </AvatarCircle>
                    <UserInfoContainer>
                      <UserName>{manager.name}</UserName>
                      <UserEmail>{manager.email}</UserEmail>
                    </UserInfoContainer>
                  </SubOption>
                ))
              ) : (
                <div style={{ padding: '12px 16px', color: '#999', fontSize: '13px' }}>
                  No managers found
                </div>
              )}
            </SubOptionsContainer>
          </OptionWrapper>

          <Divider />

          {/* Recruiter Option with nested list */}
          <OptionWrapper ref={recruiterOptionRef}>
            <UserTypeOption
              onClick={(e) => handlePersonaTypeClick('recruiter', e)}
              isExpanded={expandedPersonaType === 'recruiter'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <AvatarCircle style={{ width: '28px', height: '28px', fontSize: '11px' }}>
                  {getInitials('Recruiter')}
                </AvatarCircle>
                <span>Recruiter</span>
              </div>
              <Icon name="arrow-right" width={12} height={12} />
            </UserTypeOption>
            <SubOptionsContainer 
              $isVisible={expandedPersonaType === 'recruiter'}
              style={{
                top: `${submenuPosition.top}px`,
                right: `${submenuPosition.right}px`
              }}
            >
              {filteredRecruiters.length > 0 ? (
                filteredRecruiters.map((recruiter) => (
                  <SubOption
                    key={recruiter.email}
                    onClick={(e) => handleSubOptionClick('recruiter', recruiter, e)}
                  >
                    <AvatarCircle>
                      {getInitials(recruiter.name)}
                    </AvatarCircle>
                    <UserInfoContainer>
                      <UserName>{recruiter.name}</UserName>
                      <UserEmail>{recruiter.email}</UserEmail>
                    </UserInfoContainer>
                  </SubOption>
                ))
              ) : (
                <div style={{ padding: '12px 16px', color: '#999', fontSize: '13px' }}>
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

