const getState = ({ getStore, getActions, setStore }) => {
  return {
    store: {
      token: sessionStorage.getItem("token") || null,
      user: null,
    },
    actions: {
      setToken: (token) => {
        sessionStorage.setItem("token", token);
        setStore({ token });
      },
      logout: () => {
        sessionStorage.removeItem("token");
        setStore({ token: null, user: null });
      },
      setUser: (user) => setStore({ user }),
    },
  };
};

export default getState;
