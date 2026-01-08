import { http } from "@/lib/http";

export const followUserApi = async (userId: any) => {
  console.log("userId", userId);
  try {
    const res = await http.get(`/follow/${userId}`);
    return res.data;
  } catch (error) {
    console.error("followUserApi", error);
    throw error;
  }
};

export const unfollowUserApi = async (userId: any) => {
  try {
    const res = await http.get(`/unfollow/${userId}`);
    return res.data;
  } catch (error) {
    console.error("unfollowUserApi", error);
    throw error;
  }
};
