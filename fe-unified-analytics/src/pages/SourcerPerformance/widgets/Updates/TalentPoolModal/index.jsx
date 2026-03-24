import React, { useState } from "react";

import Modal from "../../../../../components/common/Modal";
import Button from "../../../../../components/common/Button";
import Checkbox from "../../../../../components/common/Checkbox";
import Icon from "../../../../../components/common/Icon";
import {
  ModalBody,
  Header,
  Title,
  Description,
  Actions,
  TableContainer,
  Table,
  TableHead,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  CandidateName,
  CandidateExperience,
  MatchCell,
  Footer,
} from "./styles";

const TalentPoolModal = ({ isOpen, onClose, candidates, className }) => {
  const [selectedCandidates, setSelectedCandidates] = useState([]);

  const handleSelectCandidate = (candidateId) => {
    setSelectedCandidates((prev) =>
      prev.includes(candidateId) ? prev.filter((id) => id !== candidateId) : [...prev, candidateId]
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedCandidates(candidates.map((c) => c.id));
    } else {
      setSelectedCandidates([]);
    }
  };

  return (
    <Modal onClose={onClose} className={className} position="center">
      <ModalBody>
        <Header>
          <div>
            <Title>Talent pool matching candidates</Title>
            <Description>
              Review {candidates.length} matching candidates found in your talent pool before
              external sourcing.
            </Description>
          </div>
          {/* <Actions>
            <Button text="Schedule call" icon="calendar" style={{ padding: '8px 16px' }} />
            <Button text="Send message" icon="send" style={{ padding: '8px 16px' }} />
          </Actions> */}
        </Header>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>
                  <Checkbox
                    checked={selectedCandidates.length === candidates.length}
                    onChange={(e) => {
                      console.log({ e });
                      handleSelectAll(e);
                    }}
                  />
                </TableHeader>
                <TableHeader>Candidate name</TableHeader>
                <TableHeader>Location</TableHeader>
                <TableHeader>Match</TableHeader>
                <TableHeader>Notes</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {candidates.map((candidate) => (
                <TableRow key={candidate.name}>
                  <TableCell>
                    <Checkbox
                      id={candidate.name}
                      checked={selectedCandidates.includes(candidate.name)}
                      onChange={() => handleSelectCandidate(candidate.name)}
                    />
                  </TableCell>
                  <TableCell>
                    <CandidateName>{candidate.name}</CandidateName>
                    <CandidateExperience>{candidate.experience}</CandidateExperience>
                  </TableCell>
                  <TableCell>{candidate.location}</TableCell>
                  <TableCell>
                    <MatchCell score={candidate.match}>
                      <span>{candidate.match}%</span>
                    </MatchCell>
                  </TableCell>
                  <TableCell>{candidate.notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Footer>
          <Button text="Cancel" onClick={onClose} />
          <Button text="Done" type="submit" onClick={onClose} />
        </Footer>
      </ModalBody>
    </Modal>
  );
};

export default TalentPoolModal;
