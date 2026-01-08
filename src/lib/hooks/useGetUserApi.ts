import { useQuery } from "@tanstack/react-query";
import { getProfile, ViewUserProfile } from "../api/auth";

export const useGetUserApi = () => {
  return useQuery({
    queryKey: ["get-profile"],
    queryFn: getProfile,
  });
};

export const useViewUserProfile = (userId:string) => {
  return useQuery({
    queryKey: ["view-user-profile", userId],
    queryFn: () => ViewUserProfile(userId),
  });
};

