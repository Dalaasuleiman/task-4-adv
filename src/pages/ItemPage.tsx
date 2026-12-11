import React from 'react'
import { Image } from 'react-bootstrap'
import { useLoaderData, useNavigate } from 'react-router-dom'
import type { DataItemInterface } from '../interfaces'

const ItemPage = () => {
  const itemData = useLoaderData<DataItemInterface>()
  const navigate =useNavigate()
  return (
    <div  className=" w-100 p-l-64 p-r-64 pt-4 ">
        <Image src="/assets/img/Control.png" className="mb-76 cursor-pointer" onClick={() => navigate("/dashboard")}/>
      <h1 className="fw-semibold mb-40 fs-60 text-black">{itemData.name}</h1>
      <div className='d-flex flex-column  align-items-center gap-40'>
      <Image src={itemData.image} className="size-imgItem  rounded-4 mx-auto " />
      <div className=' w-100 d-flex flex-row justify-content-between  align-items-center'>
        <p className="fw-semibold m-0  fs-60 text-black text-capitalize"> price: <span className='fs-1 fw-medium c-80'>{itemData.price}$</span></p>
        <p className="fw-semibold m-0 fs-60 text-black text-capitalize"> Added at: <span className='fs-1 fw-medium c-80'> {itemData.created_at ? new Date(itemData.created_at).toLocaleDateString("en-GB"): ""}</span></p>
      </div>
        <p className="fw-semibold m-0 fs-60 text-black text-capitalize"> updated at: <span className='fs-1 fw-medium c-80'>{itemData.updated_at ? new Date(itemData.updated_at).toLocaleDateString("en-GB"): ""}</span></p>

    </div>
    </div>
  )
}

export default ItemPage
