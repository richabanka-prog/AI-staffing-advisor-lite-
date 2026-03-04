import React, { useState, useRef } from 'react'

import {
  DownloadContainer,
  ThreeDotsButton,
} from './styles'

import OptionsList from '../OptionsList';
import Icon from '../Icon';
import Tooltip from '../Tooltip';

import useOnClickOutside from '../../../utils/useOnClickOutside';

const OPTIONS = [
  {
    title: "Download data",
    icon: "download",
  }
]

const Download = ({ onDownload }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  useOnClickOutside(dropdownRef, () => setIsOpen(false));

  return (
    <DownloadContainer>
      <Tooltip text="Download" position="bottom">
        <ThreeDotsButton onClick={onDownload}>
          <Icon name="download-black" alt="options" height="14" width="14" />
        </ThreeDotsButton>
      </Tooltip>
      {
        isOpen && (
          <OptionsList
            ref={dropdownRef}
            className="DownloadDropdown"
            options={OPTIONS}
            idKey="title"
            onSelect={(option) => {
              onDownload(option);
              setIsOpen(false);
            }}
          />
        )
      }
    </DownloadContainer>
  );
};

export default Download;
