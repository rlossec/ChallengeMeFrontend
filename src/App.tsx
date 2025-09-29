import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Layout } from "./layout/Layout";

import { routes } from "./config/routes";

import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
