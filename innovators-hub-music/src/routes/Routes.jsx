// import { createBrowserRouter } from "react-router-dom";
// import Layout from "../pages/Layout";
// import Login from "../auth/Login";
// import Register from "../auth/Register";
// import Home from "../pages/Home";
// import ForgetPassword from "../auth/Forgetpassword";
// import UserAccount from "../components/user/UserAccount";
// import UserLayout from "../components/user/UserLayout";
// import UpdatePic from "../components/user/UpdatePic";
// import UpdatePro from "../components/user/UpdatePro";
// import UpdatePassword from "../components/user/UpdatePassword";
// import AdminDashboard from "../admin/AdminDashboard";
// import AdminLayout from "../admin/AdminLayout";
// import AddAlbum from "../admin/AddAlbum";
// import DeleteUser from "../components/user/DeleteUser";
// import Dashboard from "../components/home/Dashboard";
// import AlbumDetails from "../components/home/AlbumDetails";
// import PublicRoutes from "./PublicRoutes";


// let routes = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout />,
//     children: [
//       {
//         path: "/",
//         element: <Home />,
//         children:[
//           {
//             index:true,
//             element:<Dashboard/>
//           },
//           {
//             path:"album-details",
//             element:<AlbumDetails/>
//           }
//         ]
//       },
//       {
//         path: "auth/login",
//         element: <Login />,
//       },
//       {
//         path: "auth/register",
//         element: <Register />,
//       },
//       {
//         path: "auth/forget-password",
//         element:(
//         <PublicRoutes>
//           <Register/>
//         </PublicRoutes>
//         )
//       },
//       {
//         path:"admin",
//         element:<AdminLayout/>,
//         children: [
//           {
//             index:true,
//             element:<AdminDashboard/>
//           },
//           {
//             path:"add-album",
//             element:<AddAlbum/>
//           }
//         ]
//       },
//       {
//         path:"user-profile",
//         element:<UserLayout/>,
//         children:[
//             {
//                 index:true,
//                 element:<UserAccount/>
//             },
//             {
//                 path:"update-picture",
//                 element:<UpdatePic/>
//             },
//             {
//                 path:"update-profile",
//                 element:<UpdatePro/>
//             },
//             {
//                 path:"update-password",
//                 element:<UpdatePassword/>
//             },
//             {
//               path:"delete-user",
//               element:<DeleteUser/>
//             }
        
//         ]
//       }
//     ],
//   },
// ]);

// export default routes;
import { createBrowserRouter } from "react-router-dom";
import Layout from "../pages/Layout";
import Login from "../auth/Login";
import Register from "../auth/Register";
import Home from "../pages/Home";
import ForgetPassword from "../auth/Forgetpassword";

import UserAccount from "../components/user/UserAccount";
import UserLayout from "../components/user/UserLayout";
import UpdatePic from "../components/user/UpdatePic";
import UpdatePro from "../components/user/UpdatePro";
import UpdatePassword from "../components/user/UpdatePassword";
import DeleteUser from "../components/user/DeleteUser";

import AdminDashboard from "../admin/AdminDashboard";
import AdminLayout from "../admin/AdminLayout";
import AddAlbum from "../admin/AddAlbum";

import Dashboard from "../components/home/Dashboard";
import AlbumDetails from "../components/home/AlbumDetails";

import PublicRoutes from "./PublicRoutes";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [

      // ✅ HOME ROUTE
      {
        path: "/",
        element: <Home />,
        children: [
          {
            index: true,   // 👈 This makes Dashboard show at "/"
            element: <Dashboard />
          },
          {
            path: "album-details",
            element: <AlbumDetails />
          }
        ]
      },

      // ✅ AUTH ROUTES
      {
        path: "auth/login",
        element: <Login />
      },
      {
        path: "auth/register",
        element: <Register />
      },
      {
        path: "auth/forget-password",
        element: (
          <PublicRoutes>
            <ForgetPassword />
          </PublicRoutes>
        )
      },

      // ✅ ADMIN ROUTES
      {
        path: "admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboard />
          },
          {
            path: "add-album",
            element: <AddAlbum />
          }
        ]
      },

      // ✅ USER PROFILE ROUTES
      {
        path: "user-profile",
        element: <UserLayout />,
        children: [
          {
            index: true,
            element: <UserAccount />
          },
          {
            path: "update-picture",
            element: <UpdatePic />
          },
          {
            path: "update-profile",
            element: <UpdatePro />
          },
          {
            path: "update-password",
            element: <UpdatePassword />
          },
          {
            path: "delete-user",
            element: <DeleteUser />
          }
        ]
      }

    ]
  }
]);

export default routes;