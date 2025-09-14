import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set , get) => ({
  messages: [],
  users : [],
  selectedUser: null,
  isUserLoading: false,
  isMessageLoading : false,

  getUsers : async () => {
    try {
      set({isUserLoading : true})
      const res = await axiosInstance.get("/messages/users");
      console.log(res.data)
      set({users : res.data})
      console.log(res.data.users)
    } catch (error) {
      toast.error("Something went wrong")
    }
    finally{
      set({isUserLoading : false})
    }
  },

  getMessages : async (id) => {
    try {
      set({isMessageLoading : true})
      const res = await axiosInstance.get(`/messages/${id}`);
      console.log(res.data);
      
      set({messages : res.data})
    } catch (error) {
      toast.error("Something went wrong")
    }
    finally{
      set({isMessageLoading : false})
    }
  },
  setSelectedUser : (user) => {
    set({selectedUser : user})
  },

  sendMessage: async (data) => {
    
      const {selectedUser , messages} = get()   
     try{
      const res = await axiosInstance.post(`/messages/send/${selectedUser._id}` , data)
      console.log(res.data);
      set({messages : [...messages , res.data]})
     }
     catch(error){
      toast.error("Something Went Wrong")
     }
  
     } ,

 subscribeToMessages: () => {
  const { selectedUser } = get();
  if (!selectedUser) return;

  const socket = useAuthStore.getState().socket;

  socket.on("newMessage", (newMessage) => {
    // sender field, not senderId
    const isFromOrToSelectedUser =
      newMessage.sender === selectedUser._id ||
      newMessage.receiver === selectedUser._id;

    if (!isFromOrToSelectedUser) return;

    set({
      messages: [...get().messages, newMessage],
    });
  });
},


  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    socket.off("newMessage");
  },

      


}))