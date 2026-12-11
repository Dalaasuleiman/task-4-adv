import { Link } from "react-router-dom"
import { type FormProps } from "../../interfaces"
import  './Form.css'
import '../../Style.css'
import { useRef, type FormEvent } from "react"


const Form = <T,>({logo , title , subtitle , inputs , submitTitle , footerForm , footerLinkTo, footerLinkText ,setData}: FormProps<T>) => {
    const data =useRef<object> ({})
    const previewRef = useRef<HTMLImageElement | null>(null)
    const sendData =(event : FormEvent)=>{
        event.preventDefault()
        setData?.(data.current as T)
    }
    return (
        <form className=" form w-477 bg-white d-flex flex-column justify-content-between align-items-center shadow"  onSubmit={sendData}>
            <img className="mb-43" src={logo} alt={title} />

            <h1 className="mb-2 text-black fw-semibold fs-4">{title}</h1>

            <p className= {`fw-normal fs-14 c-6C ${ title=== "SIGN IN" ? "mb-5 " : "mb-4"}`}>{subtitle}</p>

            {inputs?.map((group ) => (
                <div key={group.inputsGroup[0].id} className="w-100 d-flex flex-column justify-content-between">

                    <label  htmlFor={group.inputsGroup[0].id}  className="mb-2 fw-medium fs-14 c-6C ">{group.label}</label>

                    {(group.inputsGroup[0].type === "file")&&<label  htmlFor={group.inputsGroup[0].id} className="w-100p h-100p mt-2 mb-2 rounded-1 bg-F8 border-38 d-flex justify-content-center align-items-center overflow-hidden"> 
                        <img ref={previewRef} src="/assets/img/Uploadicon.png" alt="Upload image" />
                        </label>}
                    
                    <div className=" w-100 d-flex flex-row  gap-4 ">
                    {group.inputsGroup?.map((input) =>(
                        <input  key={input.id} 
                                type={input.type} 
                                name={input.name} 
                                placeholder={input.placeholder} 
                                id={input.id}  
                                className={`p-15 mb-20 border-E5 rounded-1 input-Group ${input.type === "file" ? "d-none" : ""}`}
                                onChange={(event) => {const file = event.target.files?.[0];
                                        data.current = {...data.current,[event.target.name]: input.type === "file" ? file : event.target.value,};
                                        if (input.type === "file" && file && previewRef.current) {previewRef.current.src = URL.createObjectURL(file);previewRef.current.className = "w-100 h-100 object-fit-cover";}
                                        }} 
                                        required                               
                                />))}
                    </div>
                </div>
            ))}
            <input type="submit" value= {submitTitle} className="w-100 p-15 mt-2 mb-4 rounded-1 bg-FE border-0 fw-medium fs-14 text-white"/>
            <p className="mt-1 fw-medium fs-14 c-6C ">{footerForm} <Link to={footerLinkTo} className="c-FE fw-medium fs-14">{footerLinkText}</Link></p>
        </form>
    )
    }

export default Form
