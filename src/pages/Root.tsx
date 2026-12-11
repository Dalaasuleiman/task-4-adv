
import { Outlet } from 'react-router-dom'

    import { useEffect, useState } from "react";
    import {Container,Nav,Button,Image,} from "react-bootstrap";
    import { useNavigate } from "react-router-dom";
    import '../Style.css'
    import type { UserInfo } from "../interfaces";
    import axios from 'axios';


    export const defaultProductImage = "/assets/img/defaultProductImage.png";
    export const handleImageError = (event : React.SyntheticEvent<HTMLImageElement, Event>,fallbackSrc: string = defaultProductImage) => {
        const img = event.currentTarget;
        img.onerror = null;
        img.src = fallbackSrc;
        };

    const Root = () => {
        const storedUser: UserInfo = JSON.parse(localStorage.getItem("user") || '{"fullName":"User","profileImage":""}');
        const navigate = useNavigate();
        const [activeTab, setActiveTab] = useState("products");
        useEffect(()=>{
            if(localStorage.getItem("token")==null){
                navigate("/")
            }
        })
        const Logout = () : void => {
                        axios
                .post("https://dashboard-back-api.wasmer.app/api/logout",null, {
                headers: {
                    "Accept": "application/json",
                    "Authorization" : localStorage.getItem("token")
                },
                })
                .then((res)=>{
                    console.log(res.data.msg)
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    navigate("/");
                })
                .catch((err)=>{
                    console.log(err.response?.data?.message);
                })

        };
        return (
            <div className=' pl-272 d-flex min-vh-100'>
            <Container fluid className=" m-0  min-vh-100 sidebar-bg vh-100 ptb-35 px-5  w-270 d-flex flex-column justify-content-between align-items-center position-fixed top-0 start-0 vh-100 overflow-y-auto ">
                <div className="w-100 text-center">
                    <div className=" w-100p mb-5 border-l ps-1 m-auto">
                        <Image
                            src="/assets/img/logoFocal.png"
                            width={90}
                            height={24}
                            className="object-fit-cover "
                            alt="logo focal X"
                            />
                    </div>
                    <Image
                    src={storedUser.profileImage }
                    roundedCircle
                    width={128}
                    height={128}
                    className="object-fit-cover mb-3 mt-2"
                    alt={storedUser.fullName}
                    />
                    <h2 className="fw-bold fs-6 text-black mb-91 mt-1">{storedUser.fullName}</h2>

                    <Nav className="flex-column  w-100">
                    <Nav.Link
                        active={activeTab === "products"}
                        onClick={() => setActiveTab("products")}
                        className={`rounded-1 fs-14 mb-20 py-2 px-40 text-start d-flex align-items-center text-black fw-medium ${activeTab === "products" ? "bg-FE " : ""}`}>
                        <Image src="/assets/img/products.png" className="me-2"/>
                        Products
                    </Nav.Link>
                    <Nav.Link
                        active={activeTab === "favorites"}
                        onClick={() => setActiveTab("favorites")}
                        className={`rounded-1 fs-14 mb-20  py-2 px-40 text-start d-flex align-items-center text-black fw-medium ${activeTab === "favorites" ? "bg-FE" : ""}`}

                    >
                        <Image src="/assets/img/bookmark.png" className="mr-19"/>
                        Favorites
                    </Nav.Link>
                    <Nav.Link
                        active={activeTab === "orders"}
                        onClick={() => setActiveTab("orders")}
                        className={`rounded-1 fs-14  py-2 px-40  text-start d-flex align-items-start text-black fw-medium ${activeTab === "orders" ? "bg-FE" : ""}`}

                    >
                        <Image src="/assets/img/bookmark.png" className="mr-19"/>
                        order list
                    </Nav.Link>

                    </Nav>
                </div>

                <Button
                    variant="link"
                    onClick={Logout}
                    className="text-black fs-14 text-decoration-none fw-medium mt-4">
                    Logout
                    <Image src="/assets/img/sign-out-alt.png" className="ms-4"/>
                </Button>
            </Container>
                <Outlet/>
            </div>
        )
    }

export default Root
