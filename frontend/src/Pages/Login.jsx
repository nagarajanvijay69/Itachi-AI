import React, { useState } from 'react'
import './Login.css'
import Navbar from '../Navbar/Navbar'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addcurrentUser } from '../Redux/Slice'

const Login = () => {

      const [Email, setEmail] = useState("")
      const [Password, setPassword] = useState("")
      const Navigate = useNavigate();
      var CurrentUser ; 
      var response;
      const dispatch = useDispatch();


      const userLogin = async () => {
        if(!Email || !Password) {
          window.alert("Please fill all the fields")
          return;
        }  
        const tempEmail = Email
        const tempPassword = Password
        

        try {
             response = await axios.post(`${import.meta.env.VITE_SERVER_URI}/login`, {
              email: tempEmail,
              password: tempPassword
           })
            if(response.data.message === "User not found Please sign up") {
              window.alert("User not found Please sign up")
              Navigate('/sign-up');
              return;
            }

            if(response.data.message === "Incorrect password") {
              window.alert("Incorrect password")
              return;
            }

            setEmail("");
            setPassword("");

            if(response.data.message === "Login successful") {
                dispatch(addcurrentUser(response.data.detail));
              Navigate('/chat-with-login');

              return;
            }

            CurrentUser = response.data.detail;
            

        } catch (error) {
          console.error("Error during login:", error);
        }
      }

  return (<>
    <Navbar />
    <div className="login">
      <div className="form">
        <div className="heading"><b>Log In</b></div>
        <div className='table'>
          <div className='row'>
            <input type="email" name='email'
             placeholder='Enter your email' className='inputs' value={Email} onChange={(e)=> setEmail(e.target.value)}/>
          </div>
          <div className='row'>
            <input type="password" placeholder='Enter your password'name='password'
             className='inputs' value={Password} onChange={(e)=> setPassword(e.target.value)}/>
          </div>
          <button onClick={userLogin} className='log-btn pointer'>Log in</button>
        </div>
        <div className="signup">New user ?</div>
        <div className="signup">Sign In to Continue</div>
       <Link className='link-width pointer' to='/sign-up'><button className='pointer'>Sign Up</button></Link> 
      </div>
      <Link to='/chat' className='link'><span className='link'>Go to Chat Page</span></Link>
    </div>
    </>
  )
}
export default Login