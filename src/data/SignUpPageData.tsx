import type { FormProps, SignUpInterface } from "../interfaces";


    export const signUpData: FormProps<SignUpInterface> = {
    logo: "/assets/img/logoFocal.png",
    title: "SIGN UP",
    subtitle: "Fill in the following fields to create an account.",
    inputs: [
        {
        label: "Name",
        inputsGroup: [
            {
            id: "firstName",
            type: "text",
            name: "first_name",
            placeholder: "First Name",
            },
            {
            id: "lastName",
            type: "text",
            name: "last_name",
            placeholder: "Last Name",
            },
        ],
        },
        {
        label: "Email",
        inputsGroup: [
            {
            id: "email",
            type: "email",
            name: "email",
            placeholder: "Enter your email",
            },
        ],
        },
        {
        label: "Password",
        inputsGroup: [
            {
            id: "password",
            type: "password",
            name: "password",
            placeholder: "Enter password",
            },
            {
            id: "password_confirmation",
            type: "password",
            name: "password_confirmation",
            placeholder: "Re-enter your password",
            },
        ],
        },
        {
        label: "Profile Image",
        inputsGroup: [
            {
            id: "profileImage",
            type: "file",
            name: "profile_image",
            },
        ],
        },
    ],
    submitTitle: "SIGN UP",
    footerForm: "Do you have an account?",
    footerLinkText: "Sign in",
    footerLinkTo: "/",
    };