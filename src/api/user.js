//  register
//  login
//  logout
//  delete
//  update
//  get user

import { target_server } from "./endPoint";


export const registerUser = async (userData) => {
    const res = await fetch(`${target_server}/api/users/register`, {
        method: "POST",
        headers: {
            'Content-Type': "application/json"
        },
        body: JSON.stringify(userData)
    });
    if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.message || "Registration Failed.")
    }
    return res.json()
}

export const loginUser = async (userData) => {
    const res = await fetch(`${target_server}/api/users/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    })
    if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.message || "Login Failed.")
    }
    return res.json()
}

export const logoutUser = async () => {
    return true;
}

export const getUserProfile = async (token) => {
    const res = await fetch(`${target_server}/api/users/profile`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });
    if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.message || "Failed to get user profile.")
    }
    return res.json()
}