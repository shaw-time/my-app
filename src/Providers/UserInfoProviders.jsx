import React, { useState } from "react";
import { UserInfoContext } from "../Context/UserInfoContext";

const UserInfoProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({
    userid: 0,
    userfname: "Guest",
    userlname: "User",
    useremail: "guest@dummy.com",
    usercontact: 9111111111,
    userrole: "guest", // fixed typo
  });

  const userInfoDetails = (userObj) => {
    setUserInfo({
      userid: userObj.id,
      userfname: userObj.firstName,
      userlname: userObj.lastName,
      useremail: userObj.email,
      usercontact: userObj.phone,
      userrole: userObj.role,
    });
  };

  return (
    <UserInfoContext.Provider value={{ userInfo, userInfoDetails }}>
      {children}
    </UserInfoContext.Provider>
  );
};

export default UserInfoProvider;