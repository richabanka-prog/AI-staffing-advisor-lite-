import React, { useState, useRef, useEffect } from "react";
import {
  IssuesFilterWrapper,
  IssuesFilterButton,
  IssuesDropdown,
  IssuesDropdownTitle,
  IssuesListContainer,
  IssueCheckboxItem,
  IssuesDropdownDone,
  SelectedIssueTag,
} from "../styles";

const ChevronDown = () => (
  <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M3 4.5L6 7.5L9 4.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IssuesFilter = ({ selectedIssues, onApply, issueOptions = [] }) => {
  const issues = issueOptions;
  const [isOpen, setIsOpen] = useState(false);
  const [localSelection, setLocalSelection] = useState(selectedIssues);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setLocalSelection(selectedIssues);
  }, [selectedIssues]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setLocalSelection(selectedIssues);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [selectedIssues]);

  const handleToggle = (issueKey) => {
    setLocalSelection((prev) =>
      prev.includes(issueKey) ? prev.filter((k) => k !== issueKey) : [...prev, issueKey]
    );
  };

  const handleDone = () => {
    onApply(localSelection);
    setIsOpen(false);
  };

  const buttonLabel = selectedIssues.length > 0 ? `Issues (${selectedIssues.length})` : "Issues";

  return (
    <IssuesFilterWrapper ref={dropdownRef}>
      <IssuesFilterButton $isOpen={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {buttonLabel}
        <ChevronDown />
      </IssuesFilterButton>
      {isOpen && (
        <IssuesDropdown>
          <IssuesDropdownTitle>Issues</IssuesDropdownTitle>
          <IssuesListContainer>
            {issues.map((issue) => {
              const isSelected = localSelection.includes(issue.key);
              return (
                <IssueCheckboxItem key={issue.key} $isSelected={isSelected}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleToggle(issue.key)}
                  />
                  {issue.label}
                </IssueCheckboxItem>
              );
            })}
          </IssuesListContainer>
          <IssuesDropdownDone onClick={handleDone}>Done</IssuesDropdownDone>
        </IssuesDropdown>
      )}
    </IssuesFilterWrapper>
  );
};

export default IssuesFilter;
