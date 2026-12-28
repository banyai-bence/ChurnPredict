import { useNavigate } from "react-router-dom";
import "./newData.css"
export default function TrainingData(){
    const navigate = useNavigate();
    return(
        <>
        <form action="">
            <table>
                <tbody>
                    <tr>
                        <td>
                            Töltse fel az új adatokat:
                            <br /> 
                            <input type="file"/>
                        </td>
                    </tr>
                </tbody>
            </table>
            
        </form>
        <button className="kovetkezoBTN" onClick={() => navigate("/results")}>Következő<span>→</span></button>
        </>
    );
}