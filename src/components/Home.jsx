import { useContext } from "react"
import {themeContext} from './ThemeContext'
export default function Home(){
const {theme} = useContext(themeContext);
    return(
        <div className={`home ${theme?"light":"dark"}`}>
            i am Home
        </div>
    )
}