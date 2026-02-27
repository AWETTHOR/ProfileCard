import { useState,useEffect } from "react";

export default function LoginForm({ isClosed, onSubmit}) {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const [formData, setFormData] = useState({
        userName:"",
        userEmail: ""
    })


    const handleChange = (e) => {
        const {name, value} = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {

            await new Promise(resolve => setTimeout(resolve, 1000))

            onSubmit?.(formData);
            isClosed()
        } catch(error) {
            alert("Submit failed:", error)
        } finally {
            setIsSubmitting(false);
        }
    }

    return(
        <div className="fixed inset-0 backdrop-blur-lg z-10 flex items-center h-screen justify-center">
            <div className="bg-gray-50 max-w-lg w-full shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-10 rounded-lg">
                <div>
                    <h2 className="text-2xl font-semibold">Enter your Details <span className="text-base text-gray-500">(name, email)</span></h2>
                </div>

                <form 
                    onSubmit={handleSubmit}
                    action="#" 
                    className="mt-6 flex flex-col space-y-3">
                    <input 
                        name="userName"
                        value={formData.userName}
                        onChange={handleChange}
                        className="border border-gray-400 py-4 px-4 rounded-md text-lg outline-0" 
                        type="text" 
                        placeholder="Enter name" />

                    <input 
                        name="userEmail"
                        value={formData.userEmail}
                        onChange={handleChange}
                        className="border border-gray-400 py-4 px-4 rounded-md text-lg outline-0" 
                        type="email" 
                        placeholder="Enter email" />


                    <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="mt-6 w-fit py-3 px-10 font-semibold bg-black text-white rounded-full">{isSubmitting ? "Saving..." : "Save Changes"}</button>
                </form>
            </div>
        </div>
    );
}