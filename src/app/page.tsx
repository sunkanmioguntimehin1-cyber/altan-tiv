// "use client";

import DashboardPage from "./(main)/dashboard/page";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { isLoggedIn } from "@/lib/auth";
// import LoadingOverlay from "@/customComp/LoadingOverlay";
// import DashboardPage from "./(main)/dashboard/page";

// export default function RootPage() {
//   const router = useRouter();

//   useEffect(() => {
//     // Redirect based on authentication status
//     if (isLoggedIn()) {
//       router.replace("/dashboard");
//     } else {
//       router.replace("/login");
//     }
//   }, [router]);

  
 

//   // Show loading while redirecting
//   return (
//     <LoadingOverlay isOpen={true} message="Loading..." animationType="pulse" />
//   );
// }

export default function RootPage() {
  return <DashboardPage />
}
