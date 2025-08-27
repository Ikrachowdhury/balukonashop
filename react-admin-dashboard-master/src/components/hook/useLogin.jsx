import { useState } from 'react';

const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);

  const login = async ({ email, password }) => {
    setLoading(true);
    setLoginError(null);

    try {
      const response = await fetch(`/api/login-admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const contentType = response.headers.get('content-type');

      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        throw new Error('Unexpected response (not JSON): ' + text);
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));

      return { success: true, user: data.user };
    } catch (error) {
      setLoginError(error.message);
      return { success: false, message: error.message };
    } finally {
      setLoading(false);
    }
  };

  return { login, loading, loginError };
};

export default useLogin;
