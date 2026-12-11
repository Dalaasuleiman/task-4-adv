import type { Dispatch, SetStateAction } from "react"


export interface InputInterface {
    id : string
    type : string
    name : string
    placeholder ? : string

}
export interface InputGroup {
    label : string
    inputsGroup : Array<InputInterface>
}
export interface FormProps <T> {
    logo : string
    title : string
    subtitle : string
    inputs : Array<InputGroup>
    submitTitle : string
    footerForm : string
    footerLinkTo: string;
    footerLinkText: string;
    setData? : React.Dispatch<React.SetStateAction<T>>
}

export interface  SignInInterface{
    email : string
    password : string
}
export interface  SignUpInterface{
    first_name : string
    last_name : string
    user_name : string
    email : string
    password : string
    password_confirmation: string
    profile_image : File | null
}

export interface UserInfo {
    fullName: string;
    profileImage: string;
    }
export interface DataItemInterface {
    created_at : string;
    id: number;
    image : string;
    name : string;
    price : string;
    updated_at: string;
}

export interface CreateItemInterface{
    name : string
    price : number | string
    image : File | null 
    submit ? : boolean
}
export interface OldValueProps extends Omit<CreateItemInterface, "image">{
    image : string | null
}

export interface ProductFormProps{
    setData :Dispatch<SetStateAction<CreateItemInterface>>
    oldValue? : OldValueProps
}

export interface ConfirmDeleteModalProps {
    show: boolean;
    onHide: () => void;
    onConfirm: () => void;
    isLoading?: boolean;
    }