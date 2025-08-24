import React, { useEffect, useState } from "react";

function Cart({ state, dispatch }) {
  console.log(state.cart);

  const [total, setTotal] = useState(0);

  useEffect(()=>{
    let cartValue =  state.cart.reduce((acc,ele,idx,array)=>
         acc + (Number(ele.price)*ele.qty)
     ,0);
     setTotal(cartValue);


  },[state.cart]);

  function changeQty(id, qty){
    console.log(id, qty);
    dispatch({type:"CHANGE_QTY", payload: {id:id, qty:Number(qty)}});
  }
  return (
    <div
      style={{
        backgroundColor: "#e5e0e0",
        display: "flex",
        flexDirection: "column",  
        margin: "10px",
        padding: "10px",
        gap: "5px",
        width: "20%"
      }}  
    >
      <span style={{alignSelf:"center"}}>Cart</span>
      <b style={{alignSelf:"center"}}>Total:${total}</b>
      { state.cart.map((prod) => (
        prod.qty > 0 &&
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            border: "2px solid red",
            padding: "10px",
          }}
          key={prod.id}
        >
          <div style={{ display: "flex" }}>
            <img
              src={prod.thumbnail}
              alt={prod.title}
              style={{ height: "120px", objectFit: "cover" }}
            />
            <div>
              <p>{prod.title}</p>
              <b>{prod.price}</b>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            <button
              style={{
                width: "50%",
                padding: "6px 20px",
                backgroundColor: "green",
                color: "white",
              }}
               onClick={()=>changeQty(prod.id, Number(prod.qty) + 1)}
            >
              +
            </button>
            <span style={{ margin: "0px 5px" }}>{prod.qty}</span>
            <button
              style={{
                width: "50%",
                padding: "6px 20px",
                backgroundColor: "red",
                color: "white",
              }}
              onClick={()=>changeQty(prod.id, Number(prod.qty) - 1)}
            >
              -
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cart;
