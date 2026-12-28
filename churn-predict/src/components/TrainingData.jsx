import { useNavigate } from "react-router-dom";
import "./trainingData.css"

export default function TrainingData(){
    const navigate = useNavigate();
    return(
        <>
        <form action="">
            <table>
                <tbody>
                    <tr>
                        <td>
                            Adja meg a projekt nevét: 
                            <input type="text" />
                        </td>
                    </tr>
                    <tr>
                        <td>
                            Töltse fel a tanítóadatokat:
                            <br /> 
                            <input type="file"/>
                        </td>
                    </tr>
                </tbody>
            </table>
            
        </form>
        <button className="kovetkezoBTN" onClick={() => navigate("/new-data")}>Következő<span>→</span></button>
        </>
    );
}