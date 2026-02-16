import { BrowserRouter } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import AppRoutes from "./routes/Routes";
import { fetchCurrentUser } from "./store/features/auth/authThunks";

function App() {

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      dispatch(fetchCurrentUser());
    }

  }, [dispatch]);

  return (
    <BrowserRouter>
      {user && <Navbar />}
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
