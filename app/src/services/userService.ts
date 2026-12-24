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
