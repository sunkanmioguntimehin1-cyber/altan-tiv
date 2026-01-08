import { showSuccessToast } from "@/lib/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { uploadProfileImg } from ".";

export const useUploadProfileImg = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  return useMutation({
    mutationFn: uploadProfileImg,
    onSuccess(data: any) {
      showSuccessToast("Successful");

      //   router.back();
      queryClient.invalidateQueries({ queryKey: ["get-profile"] });
    },
    onError(error: any) {},
  });
};
