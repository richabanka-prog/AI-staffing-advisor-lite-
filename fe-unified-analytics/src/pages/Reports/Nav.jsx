import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Nav = ({
  to
}) => {
  const navigate = useNavigate()

  useEffect(() => {
    if (!!to) {
      setTimeout(() => {
        navigate(to)
      }, 0)
    }
  }, [to])

  return (
    <span />
  );
}

export default Nav;