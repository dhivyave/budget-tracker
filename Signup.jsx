import React, { useState } from 'react'
 import "./sign.css";
function Signup() {

    const[pw1,setPw1]=useState("");
    const[pw2,setPw2]=useState("");
    const[msg,setMsg]=useState("");
    const[msgc,setMsgc]=useState("");

     function submitform(e){
        e.preventDefault();
        if((pw1!==pw2)||(pw1.length<8)){
            setMsg("enter the correct password");
            setMsgc("red");
        }
        else{
            setMsg("registered sucessfully");
            setMsgc("green");
        }
    }
  return (
  <div className='sign-all'>
    <form onSubmit={submitform}>
        <div className='signup'>
             <label htmlFor="email">Email</label>
            <input type="email"
            placeholder='enter the email'
            required/>
        </div>
        <div className='signup'>
            <label htmlFor="password">Password</label>
            <input type="password"
            placeholder='enter the password'
            value={pw1}
            onChange={(e)=>setPw1(e.target.value)}
            required
           />
        </div>
        <div className='login'>
            <label htmlFor="password">Confirm Password</label>
            <input type="password"
            placeholder='confirm password'
            value={pw2}
            onChange={(e)=>setPw2(e.target.value)}
            required
           />
        </div>
         {msg && <p style={{ color: msgc}}>{msg}</p>}
        <div className='but-sign'>
        <button type='submit'>REGISTER</button>
        </div>
    </form>
  </div>
  )
}

export default Signup