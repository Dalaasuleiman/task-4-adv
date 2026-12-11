
import { useRef, type FormEvent } from 'react';
import '../Style.css'
import type { CreateItemInterface,ProductFormProps } from '../interfaces';
import { defaultProductImage, handleImageError } from '../pages/Root';

const ProductForm = ({ setData , oldValue }: ProductFormProps) => {
        const data =useRef<CreateItemInterface> ({   
            name:"",
            price:0,
            image:null})
        const previewRef = useRef<HTMLImageElement | null>(null)
        const sendData =(event : FormEvent)=>{
            event.preventDefault()
            setData({...data.current , submit : true})
        }
    return (
        <form className="w-100 py-3 d-flex flex-column align-items-center " onSubmit={sendData}>
        <div className=" w-100 d-flex flex-row justify-content-between">
            <div className=" mr-34 d-flex flex-column justify-content-between">
            <div className='mb-43 d-flex flex-column justify-content-between'>
                <label htmlFor="product-name" className=" c-6C fs-32 fw-medium text-secondary mb-3">Name</label>
                <input
                id="product-name"
                type="text"
                placeholder="Enter the product name"
                className=" w-415 p-15  border-E5 rounded-1 input-Group"
                onChange={(event) => {data.current = { ...data.current, name: event.target.value };}}
                defaultValue={oldValue?.name}
                required
                />
            </div>

            <div className=' d-flex flex-column justify-content-between'>
                <label
                htmlFor="product-price"
                className=" c-6C fs-32 fw-medium text-secondary mb-3"
                >
                Price
                </label>
                <input
                id="product-price"
                type="text"
                placeholder="Enter the product price"
                className=" w-415 p-15  border-E5 rounded-1 input-Group"
                onChange={(event) => {data.current = { ...data.current, price: Number(event.target.value)};}}
                defaultValue={oldValue?.price}
                required 

                />
            </div>
            </div>

        <div className="d-flex flex-column">
            <label htmlFor="product-image" className= "c-6C fs-32 fw-medium text-secondary mb-3">
                Image
            </label>

            <label
                htmlFor="product-image"
                className="size-boxUpload border-38 d-flex flex-column justify-content-center align-items-center  rounded-1 bg-F8 overflow-hidden"
            >
                <img
                ref={previewRef}
                src = {oldValue?.image ||"/assets/img/Uploadicon.png"}
                onError={(event) => handleImageError(event , oldValue?.image ? defaultProductImage : "/assets/img/Uploadicon.png")}
                alt="Upload image"
                className={oldValue?.image ? "w-100 h-100 object-fit-contain" : "size-img"}
                />
            </label>

            <input
                id="product-image"
                type="file"
                accept="image/*"
                className="d-none "
                onChange={(event) => {data.current = { ...data.current, image: event?.target.files?.[0] ?? null };
                    if (event?.target.files?.[0] && previewRef.current) {
                                        previewRef.current.src = URL.createObjectURL(event?.target.files?.[0]);
                                        previewRef.current.className = "w-100 h-100 object-fit-contain";
                                    }}}

                
                
            />
        </div>
        </div>
        <input type="submit" value="Save" className="size-btnSave mt-120  rounded-1 bg-FE border-0 fw-medium fs-32 text-white"/>

        </form>
    );
};

export default ProductForm;
