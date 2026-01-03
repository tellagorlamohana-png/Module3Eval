import { createContext } from "react";
export const AuthContext = createContext();
export const Authprovider =({ childern }) => {
    const [ user,SetUser ] =useState( JSON.parse(localStorage.getItem("user"))|| null);
    const login =(email,password) =>{ if(email=== "admin@gmail.com" && password === "admin1234"){
        const data = { role: "admin"}
        SetUser(data);
        localStorage.setItem("user",JSON.stringfy(data));
        return "/admin/dashboard";
    }
    if(email=== "customer@gmail.com" && password === "customer1234"){
        const data = { role: "custmor"}
        SetUser(data);
        localStorage.setItem("user",JSON.stringfy(data));
        return "/custmors/dashboard";
    }
    alter("Invalid email or password");
    return null;
};
const logout = () => {
    SetUser(null);
    localStorage.removeItem("user");
};
return(
    <AuthContext.Provider 
    value={{ user,login,logout}}>
        {childern}
        </AuthContext.Provider>

);
};