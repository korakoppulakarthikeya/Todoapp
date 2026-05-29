import "../style/navbar.css";

function Navbar() {

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth"
      });
  };

  return (
    <nav className="navbar">

      <div className="logo">
        📝 Todo Manager
      </div>

      <ul className="nav-links">

        <li onClick={() => scrollToSection("home")}>
          Home
        </li>

        <li onClick={() => scrollToSection("tasks")}>
          Tasks
        </li>

        <li onClick={() => scrollToSection("about")}>
          About
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;