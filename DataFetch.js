import React from 'react'
// import { setEmail, setPassword } from "../../slice/DataSlice"
import { setEmail, setPassword, setData } from "../../slice/DataSlice";
import { useDispatch, useSelector } from 'react-redux';
import axios from "axios"
import { useState } from 'react';
import "../../assets/css/DataFetch.css"
import Navbar from './Navbar';

function DataFetch() {

    const { email, password } = useSelector((state) => state.data)
    const dispatch = useDispatch();
    const [login, setLogin] = useState(false)
    function handleSubmit(e) {
        e.preventDefault();
        console.log('form submitted')

        axios.post('https://api.escuelajs.co/api/v1/auth/login',
            { email, password },
            { headers: { "Content_Type": "application/json" } }
        ).then((respopnse) => {
            alert('loginsuccessful')
            console.log(respopnse.data.access_token)
            dispatch(setData());
            setLogin(true)
        }).catch((error) => {
            alert('login failed')
            console.log(error);
            setLogin(false)
        })
        console.log(email, password)

    }
    return (
        <>
            {login ? <Navbar /> : (
                <div className="datafetch-container">


                    <form onSubmit={handleSubmit} className="datafetch-form">
                        <input className="form-input" type='email' placeholder='enter your email' value={email} onChange={(e) => dispatch(setEmail(e.target.value))} />
                        <input className="form-input" type='password' placeholder='enter your password' value={password} onChange={(e) => dispatch(setPassword(e.target.value))} />
                        <button className="form-button" type="submit">Submit</button>
                    </form>



                </div>
            )}
        </>
    )
}

export default DataFetch