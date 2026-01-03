import React from "react"
import ReactDom from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { Authprovider } from "./contex/AuthContext";
 

ReactDom.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <Authprovider>
    <App/>
  </Authprovider>
  </BrowserRouter>
);