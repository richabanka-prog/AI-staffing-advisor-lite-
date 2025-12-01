# Persona Selection Dropdown

## Overview
A nested dropdown component for selecting user personas (TA Lead, Manager, or Recruiter) in the Predictive Analytics Overview tab.

## Features
- **Three persona types**: TA Leader, Manager, and Recruiter
- **TA Leader**: Direct selection (no nesting)
- **Manager & Recruiter**: Nested dropdowns with searchable lists
- **Search functionality**: Filter managers and recruiters by name or email
- **Avatar display**: Shows user initials in a colored circle
- **Responsive design**: Matches the Predictive Analytics design system

## Usage

```jsx
import PersonaSelectionDropdown from "./components/PersonaSelectionDropdown";

<PersonaSelectionDropdown
  recruiters={recruitersList}
  managers={managersList}
  onSelect={(personaType, persona) => {
    // Handle selection
    console.log('Selected:', personaType, persona);
  }}
  selectedPersonaType="ta_lead"
  selectedPersona={null}
/>
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `recruiters` | Array | Yes | List of recruiter objects with `email` property |
| `managers` | Array | Yes | List of manager objects with `email` and optional `name` |
| `onSelect` | Function | Yes | Callback when a persona is selected: `(personaType, persona) => {}` |
| `selectedPersonaType` | String | Yes | Current selected type: `'ta_lead'`, `'manager'`, or `'recruiter'` |
| `selectedPersona` | Object | No | Currently selected persona object (null for TA Lead) |

## Data Structure

### Recruiters
```json
{
  "email": "john.doe@inergroup.com",
  // Other properties are optional
}
```

### Managers
```json
{
  "email": "manager@inergroup.com",
  "name": "Manager Name" // Optional, will be derived from email if not provided
}
```

## Styling
The component uses styled-components and follows the color scheme:
- Primary color: `#303F9F` (Indigo)
- Secondary background: `#E8EAF6` (Light Indigo)
- Hover state: `#C5CAE9` (Medium Indigo)
- Avatar color: `#5E72E4` (Purple-Blue)

## Implementation Details
- Automatically formats names from email addresses if name is not provided
- Sorts lists alphabetically by name
- Search is case-insensitive and searches both name and email
- Uses `useOnClickOutside` hook to close dropdown when clicking outside
- Tracks analytics events via Mixpanel when persona is selected

