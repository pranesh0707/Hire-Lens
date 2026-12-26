import {Link} from "react-router";

const Navbar = () => {
  return (
    <nav className={"navbar"}>
        <Link to="/">
            <p className={"text-2xl font-bold text-gradient'"}>HireLens</p>
        </Link>

        <Link to="/upload">
            <p className={"primary-button font-bold w-fit"}>Upload</p>
        </Link>
    </nav>
  )
}

export default Navbar