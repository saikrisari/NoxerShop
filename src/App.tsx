import "./styles/style.css";
import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";

const LazyCustomLayout = lazy(
  () => import("./components/CustomLayout/CustomLayout")
);
const LazyMainPage = lazy(() => import("./pages/MainPage/MainPage"));

const App = () => {
  return (
    <BrowserRouter>
      <Suspense>
        <Routes>
          <Route path="/" element={<LazyCustomLayout />}>
            <Route path="/" index element={<LazyMainPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
