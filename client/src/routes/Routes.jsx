import { Routes } from "react-router-dom";
import AuthRoutes from "./AuthRoutes";
import UnauthRoutes from "./UnauthRoutes";

export default function AppRoutes() {
  return (
    <Routes>
      {UnauthRoutes()}
      {AuthRoutes()}
    </Routes>
  );
}
