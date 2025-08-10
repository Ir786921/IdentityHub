import { useState } from "react";

import Home from "./component/home";
import Header from "./component/Header";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Home />
    </>
  );
}

export default App;
