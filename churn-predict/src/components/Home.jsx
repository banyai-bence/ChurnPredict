import { useNavigate } from "react-router-dom";
import "./home.css"

export default function Home(){
    const navigate = useNavigate();
    function handleNavigate(){
        navigate('/training-data')
    }
    return(
        <section>
            <h1>Üdvözöljük (majd nev) !</h1>
            <button className="tovabbBTN" onClick={handleNavigate}>Új projekt indítása<span>→</span></button>
        </section>
    )
}