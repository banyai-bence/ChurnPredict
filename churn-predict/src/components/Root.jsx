import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
export default function Root(){
    return(
        <>
        <h2 style={{ opacity: 0.25 }}>ChurnPredict</h2>
        <Navigation></Navigation>
        <Outlet></Outlet>
        </>
    )
}