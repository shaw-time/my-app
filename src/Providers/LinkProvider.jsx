import React from "react";
import { LinksContext } from "../Context/LinksContextInfo";
import { Common, LoggedIn, GuestLink, AdminLink } from "../RouteInfo";

const LinkProvider = ({ children }) => {
  const getLinksDetails = (role = "guest") => {
    switch (role) {
      case "guest":
        return GuestLink;
      case "admin":
        return AdminLink;
      case "loggedIn":
        return LoggedIn;
      case "common":
        return Common;
      default:
        return GuestLink; // fallback
    }
  };

  return (
    <LinksContext.Provider value={{ getLinksDetails: getLinksDetails }}>

  {children}
</LinksContext.Provider>

  );
};

export default LinkProvider;

