import React from "react";

function Header({ onLoginClick, isAdmin, onLogout }) {
  return (
    <header className="header">
      <h2 className="logo">Product Admin</h2>

      {isAdmin ? (
        <button onClick={onLogout}>Logout</button>
      ) : (
        <button onClick={onLoginClick}>Admin Login</button>
      )}
    </header>
  );
}

export default Header;