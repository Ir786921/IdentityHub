import { useEffect, useState } from "react";
import  data  from "./Utils/data.util.json";
import Home from "./component/home";
import Header from "./component/Header";

function App() {
 
    useEffect(() => {
 
    if (!localStorage.getItem("users")) {
      localStorage.setItem("users", JSON.stringify(data));
    }
  }, []);

  return (
    <>
      <Header />
      <Home />
    </>
  );
}

export default App;
