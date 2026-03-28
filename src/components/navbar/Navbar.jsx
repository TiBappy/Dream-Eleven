
import logoimage from "../../assets/logo.png"
import coinimage from "../../assets/DoubleDollar.png"

const Navbar = () => {
  return (
    <div className="w-11/12 mx-auto">
      <div className="navbar bg-base-100 flex justify-between items-center">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Parent</a>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </li>
              <li>
                <a>Item 3</a>
              </li>
            </ul>
          </div>
          <div className="flex items-center">
            <img className="w-14 h-14" src={logoimage} alt="" />
          </div>
        </div>
        <div className="navbar-right hidden lg:flex">
          <ul className="flex gap-8 items-center">
            <li>Home</li>
            <li>Fixtures</li>
            <li>Team</li>
            <li>Schedule</li>
          </ul>
          <div className="navbar-end ml-5">
            <a className="btn">0 Coin <img src={coinimage} alt="" /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
