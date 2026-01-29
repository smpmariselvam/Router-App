import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  return (
    <div className="navbar">
      <Link to="/">Products</Link>
      <Link to="/cart">Cart ({cartCount})</Link>
    </div>
  );
};

export default Navbar;
