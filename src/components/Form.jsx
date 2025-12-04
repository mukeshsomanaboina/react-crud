import React, { useState } from "react";

function Form(props) {

const [product, setProduct] = useState(props.data)
const [submitted, setSubmitted] = useState(false)

let changeFormData=(event)=>{
    const{name, value} = event.target;
    setProduct({...product,[name]:value})
}


    return (
        <div className="form-overlay">
            <form>
                <div className="form-group">
                    <label>Name:</label>
                    <input className="form-control mt-2" value={product.name} onChange={changeFormData} type="name" name="name" placeholder="enter name"/>
                    {
                        submitted && product.name === "" && <span className="text-danger">product name required</span>
                    }
                </div>

                <div className="form-group">
                    <label>Price:</label>
                    <input className="form-control mt-2" value={product.price} onChange={changeFormData} type="number" name="price" placeholder="enter price"/>
                    {
                        submitted && product.price === "" && <span className="text-danger">product price required</span>
                    }
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select className="form-control mt-2" value={product.category} onChange={changeFormData} name="category">
                        <option value='-1'></option>
                        <option value={'mobiles'}>Mobiles</option>
                        <option value={'laptop'}>Laptops</option>
                        <option value={'TVs'}>TVs</option>
                    </select>
                    {
                        submitted && product.category === "" && <span className="text-danger">product category required</span>
                    }
                </div>

                <button className="btn btn-primary float-end" onClick={(e)=> { setSubmitted(true); e.preventDefault(); if(!!product.name && !!product.price && !!product.category) props.add(product)}}>Send</button>
                <button className="btn btn-danger float-end" onClick={(e)=>{e.preventDefault(); props.close()}}>Cancel</button>

            </form>

        </div>
    )
}
export default Form;