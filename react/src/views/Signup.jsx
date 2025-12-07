import { Link } from "react-router-dom";
import { useRef } from "react";
import axiosClient from "../axios-client.js";
import { useStateContext } from "../contexts/ContextProvider.jsx";
import { useState } from "react";

export default function Signup() {

    const nameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const passwordConfirmRef = useRef();
    const [errors, setErrors] = useState(null);
    const { setUser, setToken } = useStateContext();


    const onSubmit = (ev) => {
        ev.preventDefault()
        const payload = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation: passwordConfirmRef.current.value,
        }
        axiosClient.post('/signup', payload).then(({ data }) => {
            setUser(data.user)
            setToken(data.token)
        })
            .catch(err => {
                console.log(`This error occurred: ${err}`);
                const response = err.response;
                if (response && response.status === 422) {
                    console.log(response.data.errors);
                    setErrors(response.data.errors);
                }
            })


    }
    return (
        <form onSubmit={onSubmit}>
            <h1 className="title">Sign up for free </h1>
            {errors && <div className="alert">
                {Object.keys(errors).map(key => (
                    <p key={key}>{errors[key][0]}</p>
                ))}
            </div>}
            <input ref={nameRef} placeholder="Full Name" type="text" />
            <input ref={emailRef} placeholder="Email" type="email" />
            <input ref={passwordRef} placeholder="Password" type="password" />
            <input ref={passwordConfirmRef} placeholder="Confirm Password" type="password" />
            <button className="btn btn-block">Sign Up</button>
            <p className="message">
                Already Registered? <Link to="/login">Sign into Account</Link>
            </p>

        </form>
    )
}