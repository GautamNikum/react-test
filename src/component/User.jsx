
import React, { useState } from "react";

function UserForm({}) {

  
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    
    if (!name || !email) {
      setError("⚠ Name and Email are required.");
      return;
    }
   
  
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder=" Enter name"
required
      />
      
      
      <input
        type="email"
        placeholder=" Enter email"
        
        
      />
<input type="file" name="" id="" />

      <button style={{backgroundColor:"green"}} type="submit" onClick={console.log("user is added")}> Add User </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default UserForm;
