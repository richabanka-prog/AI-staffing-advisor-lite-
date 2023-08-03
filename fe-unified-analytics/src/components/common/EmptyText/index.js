import React from 'react';
import { Text } from './styles';

const EmptyText = ({ text = 'No data to display', className }) => {
  return (
    <Text className={className}>
      {text}
    </Text>
  );
}

export default EmptyText;
