
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import { AuthProvider } from "./context/AuthContext";
import { MessageProvider } from "./context/messageContext";
import { ProfileProvider } from "./context/ProfileContext";

const Providers = ({ children }) => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <MessageProvider>
            <ProfileProvider>
              {children}
            </ProfileProvider>
          </MessageProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default Providers;
