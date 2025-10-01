import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Post(props) {

    const nav = useNavigate();
    
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
   
    const [image, setImage] = useState(null); // To store the uploaded image
    const [imagesrc, setImagesrc] = useState(""); // To display the selected image preview

    function handleFileChange(e)
    {
        const file = e.target.files[0];
        //const [file] = e.target.files;
        setImage(file); // Store the file object in the state
        
        // Generate a preview of the image
        const reader = new FileReader();
        reader.onload = () => {
            setImagesrc(reader.result); // Update the imagesrc state with the base64 string
        };
        reader.readAsDataURL(file); // Read the file as a data URL
    }
    function handlerSubmit(e)
    {
        e.preventDefault();
          // Create a FormData object
        const formData = new FormData();
        formData.append("title", title);
        formData.append("price", price);
        formData.append("category", category);
        formData.append("file", image); // Append the file here


        console.log(formData)
        
        const d = axios.post('http://localhost:6500', formData,{
            headers: {
                "Content-Type": "multipart/form-data",
            }
        }
        );
        
        d.then(arg=>{
            console.log(arg);
            nav('/')
        })
        .catch(err=>{
            console.log(err)
        })
    }
   
    return (
        <div>
            <form onSubmit={handlerSubmit} encType='multipart/form-data'>
                <div className='m-3'>
                    <label htmlFor="txttitle" className='form-label'>Title</label>
                    <input  onChange={(e) => setTitle(e.target.value)} type='text' className='form-control' id='txttitle'/>
                </div>
                <div className='m-3'>
                    <label htmlFor="txtprice" className='form-label'>Price</label>
                    <input  onChange={(e) => setPrice(e.target.value)} type='text' className='form-control' id='txtprice'/>
                </div>
                <div className='m-3'>
                    <label htmlFor="txtcategory" className='form-label'>Category</label>
                    <input onChange={(e) => setCategory(e.target.value)} type='text' className='form-control' id='txtcategory'/>
                </div>
                <div style={{display:'flex'}}>
                    <div className='m-3'>
                        <label className='form-label' htmlFor="fileupload">Upload Product</label>
                        <input  onChange={handleFileChange} type="file"  className='form-control'/>
                    </div>
                    <div className='m-3  border-dotted p-3'>
                        <img  src={imagesrc} width={400}/>
                    </div>
                </div>
                <div className='m-3'>
                    <button type='submit' className='btn btn-primary'>Submit</button>

                    <button type='reset' className='btn btn-primary mx-4'>Reset</button>
                </div>
            </form>
        </div>
    );
}

export default Post;