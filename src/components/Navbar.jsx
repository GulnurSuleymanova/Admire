import { Link, NavLink } from "react-router-dom";
import { AiFillHome, AiOutlineShoppingCart, AiFillInfoCircle } from "react-icons/ai";
import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <>
      <header className="hidden md:block p-4 text-black shadow">
        <div className="container mx-auto flex justify-between items-center h-16">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </Link>

          <nav>
            <ul className="flex space-x-8 list-none">
              <NavItem to="/" label="Home" />
              <NavItem to="/shop" label="Shop" />
              <NavItem to="/about" label="About" />
            </ul>
          </nav>
        </div>
      </header>

      <header className="md:hidden p-4 text-black shadow">
        <div className="flex justify-center items-center h-16">
          <Link to="/">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </Link>
        </div>
      </header>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 text-black border-t border-gray-200 bg-white">
        <ul className="flex justify-around items-center h-16 list-none m-0 p-0">
          <NavItem to="/" label="Home" icon={<AiFillHome size={22} />} mobile />
          <NavItem
            to="/shop"
            label="Shop"
            icon={<AiOutlineShoppingCart size={22} />}
            mobile
          />
          <NavItem
            to="/about"
            label="About"
            icon={<AiFillInfoCircle size={22} />}
            mobile
          />
        </ul>
      </nav>

      <div className="md:hidden h-16" />
    </>
  );
};

const NavItem = ({ to, label, icon, mobile }) => (
  <li className="list-none">
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center font-serif  ${
          mobile ? "text-xs" : "text-lg"
        } font-medium transition ${
          isActive ? "font-bold text-black" : "text-gray-500"
        } ${mobile ? "" : "hover:underline"}`
      }
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </NavLink>
  </li>
);

export default Navbar;
