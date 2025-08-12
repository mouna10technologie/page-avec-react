import "./NavBar.css";
function NavBar() {
  return (
    <>
      <div className="div_nav">
        <img
          className="img"
          src="https://tse4.mm.bing.net/th/id/OIP.spwo6yUPZQ5yIFWA9SXYpAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="Icône robot 3D réaliste"
          width="250px"
          height="250px"
        />

        <ul>
          <li>
            <a href="">Home</a>
          </li>
          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Liens</a>
          </li>
          <li>
            <a href="">Contact</a>
          </li>
        </ul>
      </div>
    </>
  );
}
export default NavBar;
