import React, { useState } from 'react'
import "./login.css";
function Login() {

    const[pw,setPw]=useState("");
    const[msg,setMsg]=useState("");
    const [msgc,setMsgc]=useState("");

    function submitform(e){
        e.preventDefault();
        if(pw.trim()===" "||pw.length<8){
            setMsg("enter the correct password");
            setMsgc("red");
        }
        else{
            setMsg("logged in sucessfully");
            setMsgc("green");
        }
    }
  return (

    <div className='login-all'>
         
       <form onSubmit={submitform}>
       
        <div className='login'>
            <label htmlFor="email">Email</label>
            <input type="email"
            placeholder='enter the email'
            required/>
        </div>
        <div className='login'>
            <label htmlFor="password">Password</label>
            <input type="password"
            placeholder='enter the password'
            value={pw}
            onChange={(e)=>setPw(e.target.value)}
            required
           />
        </div>
         {msg && <p style={{ color: msgc}}>{msg}</p>}
        <div className='but-login'>
        <button type='submit'>LOG IN</button>
        </div>
        </form>
    </div>
  )
}

export default Login