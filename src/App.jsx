import { useState } from "react";
import LoginButton from "./assets/loginbutten";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleToggle = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <>
      <h1>Welcome to the website</h1>
      <LoginButton isLoggedIn={isLoggedIn} onToggle={handleToggle} />
    </>
  );
}

export default App;