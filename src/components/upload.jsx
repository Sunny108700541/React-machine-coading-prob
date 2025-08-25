import React,{useState} from "react";


const FileUploadPage=()=>{
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [file,setFile]=useState(null);
    const [message,setMessage]=useState("");

    const handleSubmit=async (e)=>{
        e.preventDefault();
        if(!file){
            setMessage("please select file");
            return;
        }

        const formdata=new FormData();
        formdata.append("name",name);
        formdata.append("email",email);
        formdata.append("file",file);

        try{
            const response= await fetch("http://localhost:3000/upload",{
                method:"POST",
                body:formdata,
                
            })
            const data=await response.json();

            if(response.ok){
                setMessage("form submit sucessfully");
                setEmail("");
                setName("");
               setFile(null)
            }
            else{
                setMessage("Error:"+data.message);
            }
        }catch(err){
            console.log(err);
            setMessage("someting went wrong");

        }
    }

    return(
        <div className=" flex items-center justify-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="flex flex-col bg-white p-6 rounded-2xl shadow-md w-96">
                <h2 className="text-2xl font-bold text-blue-600 mb-4 text-center">
                    Upload File
                </h2>
                <label htmlFor="name" className="mb-1 font-medium">Name</label>
                <input className="border rounded-md px-3 py-2 mb-4" type="text" value={name} onChange={(e)=>setName(e.target.value)} />

                <label className="mb-1 font-medium" htmlFor="name">Email</label>
                <input className="border rounded-md px-3 py-2 mb-4" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />

                <label htmlFor="fileupload" className="font-medium "></label>
                <input className="mb-4" type="file" onChange={(e)=>setFile(e.target.files[0])} />

                <button className="bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md font-semibold" type="submit">upload</button>
                {message && <p className="mt-4 text-center">{message}</p>}
            </form>

        </div>
    )
}



export default FileUploadPage;