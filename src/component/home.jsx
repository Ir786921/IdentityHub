import { useState } from "react";
import Main from "./Main";
import UserModals from "./Modal";
import { useUserStore } from "../Utils/ZustabdStore";
import Pagination from "./Pagination";

const Home = () => {
  const { isModelOpen, modalType } = useUserStore();

  return (
    <div>
      <Main />
      {isModelOpen && <UserModals type={modalType} />}
      <Pagination />
    </div>
  );
};

export default Home;
