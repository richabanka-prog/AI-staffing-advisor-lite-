import React, { useState } from "react";
import {
  FeedbackButtonContainer,
  FeedbackCancelButton,
  FeedbackContainer,
  FeedbackHeader,
  FeedbackInput,
  FeedbackSubmitButton,
  InsightContentAnswer,
  InsightContentAnswerContainer,
  InsightContentCardContainer,
  InsightContentQuestion,
  InsightVoteContainer,
} from "./styles";
import { InsightContentTitle } from "../styles";
import Icon from "../../common/Icon";

const InsightContentCard = ({ question, answer }) => {
  const [displayAnswer, setDisplayAnswer] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const handleFeedback = (type) => {
    if (type === "like") {
      // TODO: handle like
      setIsFeedbackOpen(true);
    }
    if (type === "dislike") {
      // TODO: handle dislike
      setIsFeedbackOpen(true);
    }
  };

  const handleFeedbackSubmit = () => {
    // TODO: handle feedback submit
    setIsFeedbackOpen(false);
  };

  return (
    <InsightContentCardContainer>
      <InsightContentQuestion>
        {question}
        <Icon
          name="chevron-down"
          className="chevron-down"
          alt="chevron-down"
          style={{
            cursor: "pointer",
            transform: displayAnswer ? "rotate(180deg)" : "rotate(270deg)",
          }}
          onClick={() => setDisplayAnswer(!displayAnswer)}
        />
      </InsightContentQuestion>
      {displayAnswer && (
        <InsightContentAnswerContainer>
          <InsightContentAnswer>{answer}</InsightContentAnswer>
          <InsightVoteContainer>
            <Icon
              name="thumbUp"
              className="thumbUp"
              alt="thumb-up"
              height={16}
              width={16}
              onClick={() => handleFeedback("like")}
              style={{ cursor: "pointer" }}
            />
            <Icon
              name="thumbDown"
              className="thumbDown"
              alt="thumb-down"
              height={16}
              width={16}
              onClick={() => handleFeedback("dislike")}
              style={{ cursor: "pointer" }}
            />
          </InsightVoteContainer>
          {isFeedbackOpen && (
            <FeedbackContainer>
              <FeedbackHeader>Additional Feedback :</FeedbackHeader>
              <FeedbackInput />
              <FeedbackButtonContainer>
                <FeedbackCancelButton onClick={() => setIsFeedbackOpen(false)}>Cancel</FeedbackCancelButton>
                <FeedbackSubmitButton onClick={handleFeedbackSubmit}>Submit</FeedbackSubmitButton>
              </FeedbackButtonContainer>
            </FeedbackContainer>
          )}
        </InsightContentAnswerContainer>
      )}
    </InsightContentCardContainer>
  );
};

export default InsightContentCard;
