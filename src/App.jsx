import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="app-container">
      <Header onToggleSidebar={toggleSidebar} />
      <Sidebar sidebarOpen={sidebarOpen} />
      <Content sidebarOpen={sidebarOpen} />
    </div>
  );
};

export default App;
