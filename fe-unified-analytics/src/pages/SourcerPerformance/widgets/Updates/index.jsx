import React from 'react';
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

const Updates = ({ data }) => {
  // const updates = [
  //   {
  //     text: '3 open roles with no sourcing activity in the last 7 days.',
  //     severity: 'critical',
  //     action: {
  //       label: 'AI outreach',
  //       onClick: () => { },
  //     },
  //   },
  //   {
  //     text: 'Outreach-to-source conversion dropped to 26% .\nAudit message templates and refine targeting using best-performing lists.',
  //     severity: 'medium',
  //     action: {
  //       label: 'Review template',
  //       onClick: () => { },
  //     },
  //   },
  //   {
  //     text: '4 matching candidates found in the talent pool for Registered nurses.',
  //     severity: 'medium',
  //     action: {
  //       label: 'Review profile',
  //       onClick: () => { },
  //     },
  //   },
  // ];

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
                <ActionButton onClick={() => { }}>
                  {update.action_label}
                </ActionButton>
              </UpdateItem>
              {index < data.length - 1 && <Divider />}
            </React.Fragment>
          ))
        }
      </UpdatesContainer>
    </Container>
  );
};

export default Updates;
