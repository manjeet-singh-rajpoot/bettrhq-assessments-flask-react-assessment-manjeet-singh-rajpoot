
                             //Navbar or Header :- Contains Top Header //

import {Link ,useLocation } from 'react-router-dom';
const Header =()=>{

                             //useLocation Hook //
let location = useLocation();

    return (<>
          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">iNotebook</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className={`nav-link ${location.pathname==="/" ? "active" : ""}`} aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className={`nav-link ${location.pathname==="/about" ? "active" : ""}`} to="/about">About</Link>
        </li>
      </ul>
      
 
      <form className="raj">
     
       
        </form>  
      
    </div>
  </div>
</nav>
    </>)
}

export default Header
