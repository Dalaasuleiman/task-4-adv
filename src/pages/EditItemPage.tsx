import { useLoaderData, useNavigate } from "react-router-dom"
import type { CreateItemInterface, DataItemInterface, ProductFormProps } from "../interfaces"
import { useEffect, useState } from "react"
import ProductForm from "../components/ProductForm"
import axios from "axios"
import { Image } from "react-bootstrap"


const EditItemPage = () => {
    const oldData = useLoaderData<DataItemInterface>()
    const [data,setData] = useState<CreateItemInterface>({
        name : oldData.name,
        price: oldData.price,
        image : null,
        submit : false
    })
    const propsProductForm :ProductFormProps = {
        setData : setData,
        oldValue: oldData
    }
    const navigate = useNavigate()
    useEffect(()=>{
        if(data.submit){
            axios.post(`https://dashboard-back-api.wasmer.app/api/items/${oldData.id}`,{
                name :data.name ? data.name : oldData.name,
                price :data.price ? data.price : oldData.price,
                image : data.image,
                "_method": "PUT"},{
                    headers:{
                        "Accept":"application/json",
                        "Authorization": localStorage.getItem("token"),
                        "Content-Type": "multipart/form-data"
                    }
            })
            .then(res => {console.log(res) 
                navigate("/dashboard")})
                .catch(err => console.log(err))
            }
    })
    console.log(oldData)
    return (
        <div className="p-l-64 pt-4">
            <Image src="/assets/img/Control.png" className="mb-76 cursor-pointer" onClick={() => navigate("/dashboard")}/>
            <h1 className="fw-semibold fs-60 text-black">EDIT ITEM</h1>
            <ProductForm {...propsProductForm}/>
        </div>
    )
    }

export default EditItemPage
