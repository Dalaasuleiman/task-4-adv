import { useEffect, useState } from "react"
import Form from "../components/Form/Form"
import { signInData } from "../data/SingInPageData"
import type { SignInInterface } from "../interfaces"
import axios from "axios"
import { useNavigate } from "react-router-dom"


const SingInPage = () => {
    const [data ,setData]=useState<SignInInterface>({email : "", password : ""})
    const navigate =useNavigate()
    useEffect(() => {
        if(data.email != "" && data.password !=""){
    axios
        .post("https://dashboard-back-api.wasmer.app/api/login", data, {
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        })
        .then((res) => {
            // console.log(res.message)
        localStorage.setItem("token" ,`Bearer ${res.data.token}`)
        const first = res.data.user.first_name.trim();
        const last = res.data.user.last_name.trim();
        const fullName = `${first[0].toUpperCase() + first.slice(1)} ${ last[0].toUpperCase() + last.slice(1)}`;
        localStorage.setItem("user",JSON.stringify({fullName : fullName,profileImage: res.data.user.profile_image || "",}));

        console.log(res.data )
        navigate("/dashboard")
        })
        .catch((err) => {
        console.log(err.response?.data?.msg);
        alert(err.response?.data?.msg ||"حدث خطأ أثناء تسجيل الدخول");
        });}
    }, [data]);
    return (
        <div>
            <Form<SignInInterface> {...signInData } setData ={setData} />
        </div>
    )
}

export default SingInPage
