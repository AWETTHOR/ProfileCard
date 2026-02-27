import {  Pencil } from 'lucide-react';
import LoginForm from './loginForm';
import { useState } from 'react';
import { createPortal } from "react-dom";


export default function ProfileCard() {
    const [profile, setProfile] = useState(() => {
        const saved = localStorage.getItem("profile");

        return saved ? JSON.parse(saved) : {
        name: "Awet Thor",
        email: "awetthor@26@gmail.com"}
    })
    const [isEditOpen, setIsEditOpen] = useState(false);

    const profileStatus = {
        name: "Awet Thor",
        email: "awetthor@26@gmail.com",
        button1: "Follow",
        button2: "Message",
        imgUrl1: "./images/avatar.jpg",
        imgUrl2: "./images/correct.png"
    }

    const { name, email, button1, button2, imgUrl1, imgUrl2 } = profileStatus;

    const handleProfileSubmit = (newData) => {
        // setProfile(prev => ({
        //     ...prev,
        //     name: newData.userName,
        //     email: newData.userEmail
        // }));
        const updated = {
            name: newData.userName,
            email: newData.userEmail
        };
        setProfile(updated);
        localStorage.setItem("profile", JSON.stringify(updated)); // ✅ persist it
        setIsEditOpen(false);

        setIsEditOpen(false)
    }

    const handleOpenEdit = () => setIsEditOpen(true);
    const handleCloseEdit = () => setIsEditOpen(false);

    return (
        <div>
            <section className="flex justify-center items-center h-screen">
                <div className="max-w-xl w-full rounded-lg shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-2">
                    <div className="bg-[linear-gradient(90deg,_hsla(211,_66%,_87%,_1)_0%,_hsla(348,_67%,_88%,_1)_50%,_hsla(272,_26%,_72%,_1)_100%)] relative rounded-lg  p-2 h-30">
                        <div className="w-30 p-1.5 absolute left-[2%] bottom-[-50%] bg-white rounded-full">
                            <img className="w-full  rounded-full object-cover" src={imgUrl1} alt="avatar" />
                            <div className="absolute w-8 right-0 bottom-2.5 bg-white p-1 rounded-full">
                                <img src={imgUrl2} alt="blue-tict" />
                            </div>
                        </div>

                    </div>
                    <div className="p-4">
                        <div className="mt-14 ">
                            <h2 className="text-2xl font-bold text-gray-800">{profile.name}</h2>
                            <span className="inline-block text-gray-500 mt-1">{profile.email}</span>
                        </div>
                        <div className='flex justify-between items-center'>
                            <div className="mt-6 flex space-x-4">
                                <button className="py-3 px-10 rounded-full bg-black text-white text-lg font-semibold hover:opacity-80 duration-150 ">{button1}</button>
                                <button className="py-3 px-9 rounded-full bg-gray-200 text-black text-lg font-semibold hover:opacity-80 duration-15">{button2}</button>
                            </div>

                            <button 
                                onClick={handleOpenEdit}
                                className='border border-gray-800 flex space-x-3 py-3  px-8 rounded-full hover:opacity-80'>
                                <Pencil  className='rotate-[-100deg]'/>
                                <span className='font-semibold'>Edit</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {
                isEditOpen && createPortal(
                    <LoginForm 
                        onSubmit={handleProfileSubmit}
                        isClosed={handleCloseEdit}
                        initialData={{
                            userName: profile.name,
                            userEmail: profile.email
                        }}
                    />,
                    document.getElementById("modal") || document.body
                )
            } 
        </div>
    );
}