import { useNavigate } from "react-router-dom"


const DemoCredentials = () => {

    const navigate = useNavigate();
    const buttonBase = "py-2 md:py-4 px-2 md:px-6 mb-5 rounded-full shadow-xl transition-all duration-300";
    return (
        <div className="w-full max-w-3xl mx-auto my-10">
            <div className="bg-white shadow-lg rounded-xl p-4 border border-purple-100 flex justify-center items-centers">
                <div>
                    <h2 className="text-lg md:text-xl font-bold text-purple-700 mb-3 flex items-center gap-2">
                        🔐 One Click Demo Admin/Doctor Login Without Credentials
                    </h2>

                    <div className="flex justify-center items-center">

                        <button
                            onClick={() => navigate('/login')}
                            className={` ${buttonBase} hover:scale-105 font-medium text-gray-700 hover:text-purple-800 border border-purple-800`}>
                            Login Here
                        </button>
                        

                    </div>


                </div>
            </div>
        </div>

    )
}

export default DemoCredentials