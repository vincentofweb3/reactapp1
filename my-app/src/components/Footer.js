import React from 'react'
import "../components/Footer.css" 

function Footer() {
  return (
    <div className='footer-wrapper'>
        <div className='footer-div'>
          <div className='contactInfo'>
            <h3>Contact Info</h3>
            <ul className='contactInfolist'>
                <li>C.E.O: Hon. Dr Victor O.I</li>
                <li>P.A: Prof Kolade</li>
                <li>Sect: Alhaji Phyzy Porshe</li>
                <li>Asst: Madam Stella BTC</li>
            </ul>
          </div>
          <div className='contactInfo'>
            <h3>Contact Address</h3>
            <ul className='contactaddresslist'>
                <li>HQ: 442-H New York standard Operation, Greenville County.</li>
                <li>District: 214 Mason Str, Greer SC 29651...</li>
                <li>District: 1011 Hawk Ridge Ct, Greer, SC 30984... </li>
                 
            </ul>
          </div>
          <div className='form'>
            <form>
            <div className='form-input'>    
            <label for="">
                <input type="text" class="form-control" placeholder="Input a valid email..."/>
            </label></div><br/>
            <div className='form-button'> 
            <button className='buttonform' >Subscribe</button>
            </div>   
            </form>
          </div>
        </div>
    </div>
  )
}

export default Footer