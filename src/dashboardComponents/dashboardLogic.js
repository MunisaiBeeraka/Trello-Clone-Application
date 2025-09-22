
export function getUsername() {
  return localStorage.getItem("username") || "Guest";
}


export function logout(navigate) {
  localStorage.removeItem("username");
  navigate("/");
}
