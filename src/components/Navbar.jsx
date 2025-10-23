import { useContext } from "react"
import {themeContext} from './ThemeContext'
import { NavLink } from "react-router-dom";
export default function Navbar(){
 const {theme, setTheme} = useContext(themeContext);
    return(
        <div className={theme?"light":"dark"}>
        <nav className="navbar">
            <div className="log">Room Service</div>
            <ul className="navList">
               <NavLink className={(e)=>{return e.isActive?"active":`${theme?"light":"dark"}`}} to='/'><li>Home</li></NavLink>
                <NavLink className={(e)=>{return e.isActive?"active":`${theme?"light":"dark"}`}} to='/rooms'><li>Rooms    </li></NavLink>
                </ul>
        </nav>
        <button className="toggleTheme" onClick={()=>{setTheme(!theme)}}>{theme?"Dark":"Light"}</button>
        </div>
    )
}