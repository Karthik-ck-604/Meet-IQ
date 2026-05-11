import { useAuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const { user, loading, login, logout, isAuthenticated } = useAuthContext();

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated,
  };
};
