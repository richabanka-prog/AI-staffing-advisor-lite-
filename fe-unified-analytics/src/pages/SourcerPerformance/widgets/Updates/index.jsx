import React, { useState } from 'react';
import {
  Container,
  Header,
  TitleWrapper,
  Badge,
  UpdatesContainer,
  UpdateItem,
  UpdateHeader,
  UpdateText,
  Divider,
  ActionButton,
} from './styles';

import Title from '../../../../components/common/Title';
import TalentPoolModal from './TalentPoolModal';

const Updates = ({ data }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Container>
      <Header>
        <TitleWrapper>
          <Title text="Updates" />
          <Badge>{data.count}</Badge>
        </TitleWrapper>
      </Header>
      <UpdatesContainer>
        {
          data.updates.map((update, index) => (
            <React.Fragment key={index}>
              <UpdateItem>
                <UpdateHeader>
                  <UpdateText>{update.message}</UpdateText>
                  <Badge variant={update.severity}>
                    {update.severity === 'critical' ? 'Critical' : 'Medium'}
                  </Badge>
                </UpdateHeader>
                <ActionButton onClick={() => {
                  if (update.action_label === 'Review profiles') {
                    setIsModalOpen(true)
                  }
                }}>
                  {update.action_label}
                </ActionButton>
              </UpdateItem>
              {index < data.length - 1 && <Divider />}
            </React.Fragment>
          ))
        }
      </UpdatesContainer>

      {
        isModalOpen && (
          <TalentPoolModal
            onClose={() => setIsModalOpen(false)}
            candidates={data.action.candidates}
            className="talent-pool-modal"
          />
        )
      }
    </Container>
  );
};

export default Updates;
