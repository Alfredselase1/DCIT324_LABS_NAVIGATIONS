import React, { createContext, useState } from "react";

export const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState({
    name: "Alfred Kosipa",
    indexNumber: "22140302",
    programme: "BSc. Computer Science",
    level: "Level 300",
    bio: "Founder of Ballpoint Sports. Passionate about football and building things.",
  });

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}
