import { Link } from "react-router-dom";
import { getFavorites } from "../utils/favorites";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>

      <Link to="/favorites">
        Favorites ({getFavorites().length})
      </Link>
    </nav>
  );
}

export default Navbar;