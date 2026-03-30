import { useState } from 'react';

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "home") return <h2>Welcome to Home Page</h2>;
    if (page === "courses") return <h2>Courses Page 📚</h2>;
    if (page === "about") return <h2>About Us Page</h2>;
    if (page === "contact") return <h2>Contact Page 📞</h2>;
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>E-Learning Platform</h1>

      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("courses")}>Courses</button>
      <button onClick={() => setPage("about")}>About</button>
      <button onClick={() => setPage("contact")}>Contact</button>

      <hr />

      {renderPage()}
    </div>
  );
}

export default App;