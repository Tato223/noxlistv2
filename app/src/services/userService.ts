const fetchCurrentUser = async () => {
  const response = await fetch(
    import.meta.env.VITE_BACKEND_API_URL + "/auth/me",
    {
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    },
  );
  if (response.ok) {
    const data = await response.json();
    return data;
  }
};
export default fetchCurrentUser;

const logoutUser = async () => {
  const response = await fetch(
    import.meta.env.VITE_BACKEND_API_URL + import.meta.env.VITE_LOGOUT_ENDPOINT,
    {
      method: "POST",
      credentials: "include",
    },
  );
  return response.ok;
};

export { logoutUser };
