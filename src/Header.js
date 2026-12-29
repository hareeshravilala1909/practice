import React from "react";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid bg-secondary-subtle ">

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Items */}
        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">

            <li className="nav-item">
              <a className="nav-link active" href="/" aria-current="page">Active</a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="/loop" aria-current="page">Loop</a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="/" aria-current="page">api call</a>
            </li>

            <li className="nav-item">
              <a className="nav-link active" href="/" aria-current="page">lazy loading</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="/star" aria-current="page">Rating</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="/Products" aria-current="page">Products</a>
            </li>
            <li className="nav-item">
              <a className="nav-link active" href="/FiveStar" aria-current="page">FiveStar</a>
            </li>
            


          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Header;