import React from 'react';
import { Text } from './styles';

const EmptyText = ({ text = 'No data to display' }) => {
  return (
    <Text>
      {text}
    </Text>
  );
}

export default EmptyText;
