import TALeadView from "./views/TALeadView";
import ManagerView from "./views/ManagerView";
import RecruiterView from "./views/RecruiterView";

const RecruitersView = (props) => {
  const { selectedPersonaType } = props;

  if (selectedPersonaType === "recruiter") {
    return <RecruiterView {...props} />;
  }
  if (selectedPersonaType === "manager") {
    return <ManagerView {...props} />;
  }
  return <TALeadView {...props} />;
};

export default RecruitersView;
