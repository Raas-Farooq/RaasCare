import { ArrowRight, ShieldCheck, Stethoscope } from "lucide-react"
import { type LoginSubmitProps } from "./globalTypes";

interface submitResultProps{
    submitResult:(data: LoginSubmitProps) => Promise<void>
} 

const DemoLogin = ({submitResult}:submitResultProps) => {


    return(
        <div>
                <p className="text-yellow-600"> One Click Demo Login For Visitors without credentials</p>
                <div className="flex justify-between gap-5 my-4">
                    <button
                        onClick={() => submitResult({ email: "raas@gmail.com", password: 'raas$0022' })}
                        className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow-md transition"
                    >
                        Login as Admin <ArrowRight size={15} />
                        <ShieldCheck />
                    </button>
                    <button
                        onClick={() => submitResult({ email: "ijaz@gmail.com", password: 'ijazHassan' })}
                        className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-3 py-1 
                " >Login as Doctor <ArrowRight size={15} /> <Stethoscope /></button>
                </div>
            </div>
    )
}

export default DemoLogin