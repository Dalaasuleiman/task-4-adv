import { Outlet } from "react-router-dom"


const AuthPage = () => {
    return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{
        background: "linear-gradient(71.17deg, #FEAF00 19.35%, #F8D442 90.12%)",
        }}>
            <Outlet/>
        </div>
    )
}

export default AuthPage
