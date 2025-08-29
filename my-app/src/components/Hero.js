import React from "react";
import "../components/Hero.css";

function Hero() {
  return (
    <div className="Hero-wrapper">
      <div className="Hero-content">
        
        <div className="container">
          <div className="first-content-hero">
            <img src="logo192.png " />
            <div className="Front-end-text">
              <ul>
                <h3>
                  <u>Front-end Developer</u>
                </h3>
                <li>HTML</li>
                <li>CSS</li>
                <li>JAVASCRIPT</li>
              </ul>
            </div>
          </div>

          <div className="second-content-hero">
            <h1>HI!!!</h1>
            <h5> I'm Vincent by name, i'm the founder of Vincent TV... </h5>
            <h5>I'm also a Front-end Developer...</h5>
            <p>
              A company named Vincent Tv is well-knowned company that deals with
              the
              <br /> promotion of people's bussiness on social media platform.
              They also have shares with the Unify Tech Solution dealer in sales
              of phone and phone repair and also has the biggest shares in
              Unify-Pay.
              <br />
              Vincent Tv is owned by a well-knowned man named Vincent
              <br />
              Vincent Tv main objecive is to increase the development of the
              society and the country at large{" "}
            </p>
          </div>
        </div>

      </div>

      <div className="sidebar-wrapper">
          <div className="sidebar">
            <input
              className="NavInput"
              type="text"
              placeholder="Enter your search"
            />
            <button onclick="search()">Search</button>
          </div>
          {/* <div className="Navlinks">
            <a href="#">Home </a>
            <a href="#">About Us</a>
            <a href="#">Our services</a>
            <a href="#">Contact Us</a>
            
          </div> */}
          <div>
            <a href="#">Testing</a>
          </div>
        </div>
    </div>
  );
}

export default Hero;

// {/* // ="col-6 " style="margin-top: 20px;"
// class="col-6  " style="margin-top: 120px;"
// style="text-align: center; text-size-adjust: 500px;"
// style="text-align: center" */}
//  style="border-radius: 100%; margin-left: 50px;"
//  width="65%" height="330px"
