import React from 'react';
import { Link } from 'react-router-dom';

function Navbar(props) {
    return (
        <div className="d-flex flex-column vh-100 p-3 bg-light" style={{width:'250px'}}>
            <Link to="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-decoration-none">
            <span className="fs-4">Operations</span>
            </Link>
            <hr></hr>
            <ul className="nav nav-pills flex-column mb-auto">
            <li className="nav-item">
                <Link to="/" className="nav-link active" aria-current="page">
                    Get All Data
                </Link>
            </li>
            <li>
                <Link to="/post" className="nav-link link-dark">
                    Add new Record
                </Link>
            </li>
            <li>
                <Link to="/" className="nav-link link-dark">
                Courses
                </Link>
            </li>
            <li>
                <Link to="/" className="nav-link link-dark">
                Models
                </Link>
            </li>
            <li>
                <Link to="/" className="nav-link link-dark">
                Contact
                </Link>
            </li>
            </ul>

            <hr></hr>
            <div className="dropdown">
            <Link to="/" className="d-flex align-items-center text-decoration-none dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                <img src="https://avatar.iran.liara.run/public" width={40} alt="Profile" className="rounded-circle me-2"/>
                <strong>User</strong>
            </Link>
            <ul className="dropdown-menu text-small shadow">
                <li><Link className="dropdown-item" to="/">Profile</Link></li>
                <li><Link className="dropdown-item" to="/">Settings</Link></li>
                <li><hr className="dropdown-divider"></hr></li>
                <li><Link className="dropdown-item" to="/">Sign out</Link></li>
            </ul>
            </div>
        </div>
    );
}

export default Navbar;