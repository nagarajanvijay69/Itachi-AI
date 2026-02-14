import React from 'react'
import './Home.css'
import Navbar from '../Navbar/Navbar'
import { Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import Load from './Load'


const Home = () => {
  const [Loading, setLoading] = useState(true);

  const InitMessage = () => {
    const messages = axios.get(`${import.meta.env.VITE_SERVER_URI}`);
    messages.then((res) => {
      console.log(res.data);
      setLoading(false);
    }).catch((err) => {
      console.error("Error fetching initial message:", err);
    });
  }

  useEffect(() => {
    InitMessage();
  }, []);


  return (
    <>
      {Loading ? <Load /> :
        <div className="home">
          <Navbar />
          <div className="home-element">
            {/* <Sidebar /> */}
            <div className="info-bar">
              <div className="info-1">
                <img src="./itachi.jpg" />
                <div className="title-1">Hey Bro!</div>
                <div className="title-2"><b>Iam Itachi Uchiha</b></div>
              </div>
              <div className="info-2">
                <div className="title"><b>Please Login To Continue</b></div>
                <div className="section-btn">
                  <Link to='/chat' className='hide-link'><button className='chat-btn'>Chat Now</button></Link>
                  <Link to='/log-in' className='hide-link'><button className='log-btn'>Login</button></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default Home