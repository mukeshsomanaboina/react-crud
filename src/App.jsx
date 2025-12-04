import { useEffect, useState } from "react";
import Form from "./components/Form";
import UserList from "./components/UserList";
import { getData, deleteData, postData, putData } from "./services/api";


function App(){
const[products, setProducts] = useState([])
const[openForm, setOpenForm] = useState(false)
const[edit, setEdit] = useState(false)
const[initialForm, setForm] = useState({name:'',price:'',category:''})

  useEffect(
    () => {
     getProducts()
    },[]);


  let getProducts = async () => {
    let res = await getData()
     setProducts(res.data)
  };

  let deleteProduct = async(id) => {
    await deleteData(id)
    getProducts()
  }

  let addProduct = async(product) => {
    let data={
      name:product.name,
      price:product.price,
      category:product.category
    }
    if(edit)
      await putData(product.id, data)
    else
    await postData(data)
    getProducts()
    setOpenForm(false)
  }

  let editProduct = (data) => {
    setForm(data)
    setOpenForm(true)
    setEdit(true)
  }

  let showForm = () => {
    setOpenForm(true)
    setForm({name:'',price:'',category:''})
  }

  let closeForm = () => {
    setOpenForm(false)
  }

  return(
<div className="wrapper m-5 w-50">
  <h1 className="wrapper-1"> CRUD Operations </h1>
  <button className="btn btn-primary" onClick={()=>{showForm()}}>Add Product</button>
  <UserList products={products} onDelete={deleteProduct} edit={editProduct}/>
  {
    openForm && <Form close={closeForm} data={initialForm} add={addProduct}></Form>
  }
</div> 
 )
}

export default App;