import React from "react"
import {Link} from 'react-router-dom'

export default function Homes() {
  return(
 <div> 
   <nav>
    <ul>
        <Link to='/'>Homes</Link>
    </ul>

    <ul>
        <Link to='/About'>About</Link>
    </ul>

    <ul>
        <Link to='/Contact'>Contact</Link>
    </ul>
   </nav>
 </div>
  );
}