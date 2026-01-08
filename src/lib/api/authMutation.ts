import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ViewUserProfile } from "./auth";

export const useViewUserProfile123 = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ViewUserProfile,
    onSuccess(data: any) {
      // showSuccessToast({
      //   message: data.message,
      // });

      queryClient.invalidateQueries({ queryKey: ["get-profile"] });
    },
    onError(error: any) {},
  });
};
