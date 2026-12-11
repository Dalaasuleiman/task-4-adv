
import { useEffect, useState } from "react"
import Form from "../components/Form/Form"
import { signUpData } from "../data/SignUpPageData"
import type { SignUpInterface } from "../interfaces"
import { useNavigate } from "react-router-dom"
import axios from "axios"



const SignUpPage = () => {
    const [data ,setData]=useState<SignUpInterface>({    
        first_name : "",
        last_name : "",
        user_name : "",
        email : "",
        password : "",
        password_confirmation: "",
        profile_image :null})

            const navigate =useNavigate()
    useEffect(() => {
        if(data.email != "" && data.password !=""){
            const user_name =`${data.first_name.trim()}_${data.last_name.trim()}`
            const payload: SignUpInterface = {...data,user_name: user_name};
            axios
                .post("https://dashboard-back-api.wasmer.app/api/register", payload, {
                headers: {
                    "Accept": "application/json",
                    "Content-Type" : "multipart/form-data",

                },
                })
                .then((res) => {
                localStorage.setItem("token" ,`Bearer ${res.data.data.token}`)
                const first = res.data.data.user.first_name.trim();
                const last = res.data.data.user.last_name.trim();
                const fullName = `${first[0].toUpperCase() + first.slice(1)} ${ last[0].toUpperCase() + last.slice(1)}`;
                localStorage.setItem("user",JSON.stringify({fullName : fullName,profileImage: res.data.data.user.profile_image || "",}));
                console.log(res.data)
                navigate("/dashboard")
                })
                .catch((err) => {
                console.log(err.response?.data?.message);
                alert(err.response?.data?.message ||"حدث خطأ أثناء إنشاء الحساب");
                });}
            }, [data]);

    return (
        <div>
            <Form<SignUpInterface> {...signUpData} setData ={setData}/>
        </div>
    )
}

export default SignUpPage
