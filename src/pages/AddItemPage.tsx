import { Image } from "react-bootstrap"

import { useEffect, useState } from "react"
import type { CreateItemInterface } from "../interfaces"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import ProductForm from "../components/ProductForm"


const AddItemPage = () => {
  const [data,setData] = useState<CreateItemInterface>({
    name:"",
    price:0,
    image:null
  })
  console.log(data)
  const navigate =useNavigate()
  useEffect(() => {
  if (!data.name && !data.price) return;
  axios
    .post("https://dashboard-back-api.wasmer.app/api/items", data, {
      headers: {
        "Accept": "application/json",
        "Content-Type" : "multipart/form-data",
        "Authorization" : localStorage.getItem("token")
      },
    })
    .then((res) => {
      console.log(res.data);
      navigate("/dashboard"); 
    })
    .catch((err) => {
      console.log(err.response?.data?.message);
      alert(err.response?.data?.message || "حدث خطأ أثناء حفظ المنتج");
    });
}, [data]);
  return (
    <div className="p-l-64 pt-4">
      <Image src="/assets/img/Control.png" className="mb-76 cursor-pointer" onClick={() => navigate("/dashboard")}/>
      <h1 className="fw-semibold fs-60 text-black">ADD NEW ITEM</h1>
      <ProductForm setData={setData}/>
    </div>
  )
}

export default AddItemPage
