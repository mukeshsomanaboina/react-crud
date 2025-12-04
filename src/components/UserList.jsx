import React from "react";

function UserList({ products, onDelete, edit}) {
  return (
    <table className="table m-3">
      <thead>
        <tr>
          <th>Id</th>                                        
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          
        </tr>
      </thead>
      <tbody>
        {products && products.length > 0 ? (
          products.map((data) => (
            <tr key={data.id}>
              <td>{data.id}</td>
              <td>{data.name}</td>
              <td>{data.price}</td>
              <td>{data.category}</td>
              <td>
                <button className="btn btn-primary m-1" onClick={() => edit(data)}>Edit</button>
              </td>
              <td>
                <button className="btn btn-danger m-1" onClick={()=>onDelete(data.id)}>Delete</button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center">
              No products available
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default UserList;
