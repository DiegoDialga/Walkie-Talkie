import {create} from "zustand/react";
import {axiosInstance} from "../lib/axios.js";
import toast from "react-hot-toast";
import {io} from "socket.io-client";

const BASE_URL = "http://localhost:5001";

export const useAuthStore = create((set, get) => ({
    authUser: null,
    isSigningUp: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,
    onlineUsers: [],
    socket: null,

    checkAuth: async () => {
        try {
            const res = await axiosInstance.get('/auth/check');
            set({authUser: res.data});
            get().connectSocket();
        } catch (err) {
            console.log(err);
            set({authUser: null, isSigningUp: false})
        }finally {
            set({isCheckingAuth: false});
        }
    },
    signup: async (data) => {
        set({isSigningUp: true});
        try{
            const res = await axiosInstance.post('/auth/signup', data);
            toast.success("Account created successfully");
            set({authUser: res.data});
            get().connectSocket();


        }catch (err){
            toast.error(err.response.data.message);
        }finally {
            set({isSigningUp: false});
        }
    },
    login: async (data) => {
        set({isLoggingIn: true});
        try{
            const res = await axiosInstance.post('/auth/login', data);
            set({authUser: res.data});
            toast.success("Account login successfully");

            get().connectSocket()
        }catch (err){
            toast.error(err.response.data.message);
        }finally {
            set({isLoggingIn: false});
        }
    },
    logout: async () => {
        try{
            await axiosInstance.post('/auth/logout');
            toast.success("User logged out successfully");
            set({authUser: null});
            get().disconnectSocket();
        }catch(err){
            console.log(err);
        }
    },
    updateProfile: async (data) => {
        set({isUpdatingProfile: true});

        try{
            const res = await axiosInstance.put('/auth/update-profile', data);
            set({authUser: res.data});
            toast.success("Profile updated successfully");
        }catch (e) {
            console.log("error in update profile: ", e);
            toast.error(e.response.data.message);
        }finally {
            set({isUpdatingProfile: false});
        }
    },
    connectSocket: () => {
        const {authUser} = get();
        if(!authUser || get().socket?.connected()) return;

        const socket = io(BASE_URL, {

        })

        socket.connect();
        set({socket: socket});
    },
    disconnectSocket: () => {
        if(get().socket?.connected) get().socket.disconnectSocket();
    }


}))