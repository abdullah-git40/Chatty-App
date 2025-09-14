import React, { useRef, useState } from 'react'
import { useChatStore } from '../store/useChatStore'
import { Image, Send, X } from 'lucide-react'

function MessageInput() {
    const [text , setText] = useState("")
    const [imagePreview , setImagePreview] = useState(null)
    const fileInputRef = useRef(null)
    const {sendMessage} = useChatStore()

    function handleImageChange(e){
        const file = e.target.files[0]
        if(!file.type.startsWith("image/")){
            return toast.error("Invalid file type")
        
        }
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onloadend = () => {
            setImagePreview(reader.result)
        }
    }

    function removeImage(){
        setImagePreview(null)
        if(fileInputRef.current){
            fileInputRef.current.value = null
        }
        
    }

   async function handleSendMessage(e){
        e.preventDefault()
        if(!text.trim() && !imagePreview){
            return toast.error("Message cannot be empty")
        }
        try{
            await sendMessage({
                text : text.trim(),
                image : imagePreview
            })
         setText("")
            setImagePreview(null)

            if(fileInputRef.current){
                fileInputRef.current.value = null
            }
            
        }catch(error){
            console.log(error)
        }
    }
  return (
    <div>
        {
            imagePreview && (
                <div className="mb-3 flex items-center gap-2">
                    <div className='relative'>
                        <img src={imagePreview} alt="" className='w-20 h-20 object-cover rounded-lg border border-zinc-700' />
                        <button onClick={removeImage} className='absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-base-300 flex items-center justify-center ' type='button' >
                            <X className='size-3' />
                        </button>
                    </div>
                </div>

            )
        }
        <form onSubmit={handleSendMessage} className='flex items-center gap-2'>
            <div className='flex-1 flex gap-2'>
                <input type="text" placeholder='Type a message' value={text} onChange={(e) => setText(e.target.value)} className='w-full input input-bordered rounded-lg input-sm sm:input-md' />
                <input type="file" accept='image/*' onChange={handleImageChange} ref={fileInputRef} className='hidden' />
                <button type='button' onClick={() => fileInputRef.current?.click()} className={`hidden sm:flex btn btn-circle ${imagePreview? "text-emerald-500" : "text-zinc-400"}`} >
                    <Image size={20} />
            
                </button>
            </div>
            <button type='submit' className='btn btn-circle btn-sm' disabled={!text.trim() && !imagePreview } > <Send size={20} /> </button>
        </form>
    </div>
  )
}

export default MessageInput