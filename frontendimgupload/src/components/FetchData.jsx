import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function FetchData(props) {
    const nav = useNavigate();
    const [data, setData] = useState([]);
    const [okay, setOkay] = useState(false);
    async function getAllData()
    {
        const d  = await axios.get('http://localhost:6500');
        console.log(d.data);
        setData(d.data);
    }
    
    useEffect(()=>{
        getAllData();
    },[okay])

   
    function HandlerDelete(id, filename) {
        if (window.confirm("Are you sure you want to delete this product?")) {
            axios.delete(`http://localhost:6500/${id}`, {
                data: { filename } // Send filename to delete from server
            })
            .then(response => {
                console.log(response.data.message);
                setOkay(!okay);
               
            })
            .catch(error => {
                console.error("Error deleting product:", error);
            });
        }
    }
    
    return (
        <div>
            <table className='table table-light table-striped table-hover'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>File-Image</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map(item=>
                            <tr>
                                <td>{item._id}</td>
                                <td>{item.title}</td>
                                <td>{item.category}</td>
                                <td>{item.price}</td>
                                
                                <td><img src={`http://localhost:6500/uploads/${item.file.filename}`} width={100}/></td>
                                <td><button onClick={()=>nav('/edit/'+item._id)} className='btn btn-warning'>Edit</button></td>
                                <td><button onClick={()=>HandlerDelete(item._id, item.file.filename)} className='btn btn-danger'>Delete</button></td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );
}

export default FetchData;