import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import profileService from "../services/profileService";

const ProfileContext = createContext(null);

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch the public profile
  const refreshProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await profileService.getPublicProfile();

      setProfile(data);

      return data;
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Unable to load profile";

      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update the existing profile
  const updateProfile = useCallback(
    async (id, profileData) => {
      try {
        setError(null);

        const updatedProfile = await profileService.updateProfile(
          id,
          profileData
        );

        setProfile(updatedProfile);

        return updatedProfile;
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Unable to update profile";

        setError(message);
        throw err;
      }
    },
    []
  );

  // Fetch profile once when provider mounts
  useEffect(() => {
    refreshProfile().catch(() => {
      // Error is already stored in context.
    });
  }, [refreshProfile]);

  const value = {
    profile,
    loading,
    error,
    setProfile,
    refreshProfile,
    updateProfile,
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};

// Custom hook
export const useProfileContext = () => {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error(
      "useProfileContext must be used inside ProfileProvider"
    );
  }

  return context;
};