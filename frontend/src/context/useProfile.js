import { useProfileContext } from "../context/ProfileContext";

const useProfile = () => {
  return useProfileContext();
};

export default useProfile;