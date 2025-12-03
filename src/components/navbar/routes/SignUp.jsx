import React from 'react'
import './SignUp.css'
import { Link } from 'react-router-dom'
import SideImg from '../../../assets/dl.beatsnoop 1.png'
function SignUp() {
  return (
    <>
      <div id="main">
        <div className="left">
          <img src={SideImg} alt="" />
        </div>
        <div className="right">
          <div className="frame759">
            <div className="text1">
              <h1>Create an account</h1>
              <p>Enter your details below</p>
            </div>
            <form id='f1'>
              <input type="text" placeholder='Name' required/><br />
              <input type="text" placeholder='Email or Phone Number' required/><br />
              <input type="password" placeholder='Password' required/><br />
            </form>
            <div className="button">
              <Link to={'/'}><button id='btn1' type='submit' form='f1'>Create Account</button></Link><br />
              <a href="https://accounts.google.com/signup" target='_blank'><button id='btn2'><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png" alt="" /> Sign up with Google</button></a>
              <p>Already have account? <Link to={'/login'} >Log in</Link></p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default SignUp
