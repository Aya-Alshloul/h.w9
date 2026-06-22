function LoginButton({ isLoggedIn, onToggle }) {
  if (isLoggedIn) {
    return <button onClick={onToggle}>Logout</button>;
  }

  return <button onClick={onToggle}>Login</button>;
}

export default LoginButton;