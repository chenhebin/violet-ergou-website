"use client";

import React, { createContext, useContext } from "react";
import { AwardItem, defaultProfile, ProfileConfig } from "@/data/profile";

const ProfileContext = createContext<ProfileConfig>(defaultProfile);

export function ProfileProvider({
  value,
  children,
}: {
  value: ProfileConfig;
  children: React.ReactNode;
}) {
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile(): ProfileConfig {
  return useContext(ProfileContext);
}

export function useAllAwards(): AwardItem[] {
  const p = useProfile();
  return p.awards;
}
