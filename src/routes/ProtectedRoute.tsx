// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import Loading from "@/components/shared/Loading";

// // import { useAuth } from "@/hooks/useAuth";

// export default function ProtectedRoute() {
//   const { isAuthenticated, isLoading } = useAuth();

//   const location = useLocation();

//   if (isLoading) {
//     return <Loading />
//   }

//   if (!isAuthenticated) {
//     return (
//       <Navigate
//         to="/login"
//         replace
//         state={{
//           from: location,
//         }}
//       />
//     );
//   }

//   return <Outlet />;
// }
