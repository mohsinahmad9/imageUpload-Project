import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function Edit(props) {
    const {id} = useParams();
    const nav = useNavigate();
   

    const [product, setProduct] = useState({
        title: '',
        price: '',
        category: '',
        file: null
    });
    
    const [imgsrc, setImageSrc] = useState('');
    const [oldImg, setOldImage] = useState(null);
    const [image, setImage] = useState(null);

    async function getSingleProductData()
    {
        const d = await axios.get('http://localhost:6500/'+id);
        setProduct(d.data);
        setOldImage(d.data.file.filename);
        setImageSrc('http://localhost:6500/uploads/'+d.data.file.filename);
    }
    
    useEffect(()=>{
        getSingleProductData();
    },[id])
    function HandlerChange2(e)
    {
        const file = e.target.files[0];
        //const [file] = e.target.files;
        setImage(file); // Store the file object in the state
        
        //add image to product object
        setProduct({...product,file:image});
        // Generate a preview of the image
        const reader = new FileReader();
        reader.onload = () => {
            setImageSrc(reader.result); // Update the imagesrc state with the base64 string
        };
        reader.readAsDataURL(file); // Read the file as a data URL
    }
    function HandlerChange(e) {
        const file = e.target.files[0];
        setImage(file); // Correctly store the file
        setProduct(prev => ({ ...prev, file: file })); // Update product properly
    
        // Generate a preview of the image
        const reader = new FileReader();
        reader.onload = () => setImageSrc(reader.result);
        reader.readAsDataURL(file);
    }

    async function HandlerSubmit2(e)
    {
        e.preventDefault();
        // Create a FormData object
      const formData = new FormData();

        console.log('yaha tak chal rha hai');
        formData.append("title", product.title);
        formData.append("price", product.price);
        formData.append("category", product.category);
        formData.append("file", product.file); // Append the file here
        formData.append("oldfile", oldImg); // Append the oldfile here
        console.log(formData);
        try {
            const response = await axios.put(`http://localhost:6500/${id}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            console.log(response);
            nav('/'); // Navigate on success
        } catch (error) {
            console.error("Error updating product:", error);
        }
    }
    async function HandlerSubmit(e) {
        e.preventDefault();
        const formData = new FormData();
        
        formData.append("title", product.title);
        formData.append("price", product.price);
        formData.append("category", product.category);
        formData.append("file", image); // Fix: Use `image` instead of `product.file`
        formData.append("oldfile", oldImg);
    
        try {
            const response = await axios.put(`http://localhost:6500/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            console.log(response);
            nav('/'); // Redirect only after successful update
        } catch (error) {
            console.error("Error updating product:", error);
        }
    }
    
    return (
        
        <div className='row mt-4'>
            
            <div className='col-md-8'>
                <form onSubmit={HandlerSubmit} encType='multipart/form-data'>
                <div className='m-3'>
                    <label className='form-label'>Title</label>
                    <input name='title' value={product.title}  onChange={(e) => setProduct({...product, title:e.target.value})} type="text" className='form-control'/>
                </div>
                <div className='m-3'>
                    <label className='form-label'>Price</label>
                    <input name='price' value={product.price}  onChange={(e) => setProduct({...product, price:e.target.value})} type="text" className='form-control'/>
                </div>
                <div className='m-3'>
                    <label className='form-label'>Category</label>
                    <input name='category' value={product.category}  onChange={(e) => setProduct({...product, category:e.target.value})} type="text" className='form-control'/>
                </div>
                <div style={{display:'flex'}}>
                    <div className='m-3'>
                        <label className='form-label'>Upload Product</label>
                        <input name='file' type="file"  onChange={HandlerChange} className='form-control'/>
                    </div>
                    <div className='m-3  border-dotted p-3'>
                    <img  src={imgsrc} width={100}/>
                    </div>
                </div>
                <div className='m-3'>
                    <button className='btn btn-primary' type='submit'>Update</button>
                </div>
                </form>
            </div>
        </div>
    );
}

export default Edit;