import { Outlet, useNavigate } from "react-router-dom";
import Navigation from "./Navigation";
import "./root.css"

export default function Root(){
    const navigate = useNavigate();
    return(
        <>
        <button className="logo" onClick={() => navigate("/")}>ChurnPredict</button>
        <Navigation></Navigation>
        <hr style={{height: "3px", backgroundColor: "black",  opacity: 0.25}}/>
        <Outlet></Outlet>
        </>
    )
}