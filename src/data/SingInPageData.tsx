import type { FormProps, SignInInterface } from "../interfaces";

export const signInData: FormProps<SignInInterface> = {
logo: "/assets/img/logoFocal.png",
title: "SIGN IN",
subtitle: "Enter your credentials to access your account",
inputs: [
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
        placeholder: "Enter your password",
        },
    ],
    },
],
submitTitle: "SIGN IN",
footerForm: "Don't have an account?",
footerLinkText: "Create one",
footerLinkTo: "/SingUpPage",
};