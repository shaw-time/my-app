import React from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

export const Demo5 = () => {
  const fetchUsers = async () => {
    const response = await axios.get("https://dummyjson.com/users");
    return response.data.users; // return the array of users
  };

  const { data, error, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error hai bhai {error.message}</h1>;
  }

  return (
    <>
      {data.map((u) => (
        <div key={u.id}>
          {u.username}
        </div>
      ))}
    </>
  );
};