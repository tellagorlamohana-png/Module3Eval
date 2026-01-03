import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-route-dom";

const Login =( =>{
    const emailREf =useRef();
    const passRef = useRef();
    const { login } = useContext(AuthContext);
    useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin =() => {
        const path = login(emailREf.current.value,passRef.current.valur);
        if (path) navigate(path);

    };
    return (
        <div>
            <h2>Login</h2>
            <input ref={emailRef}
            placeholder="password"/>
            <button onClick={handleLogin}
>Login</button>        </div>
    );
};
)