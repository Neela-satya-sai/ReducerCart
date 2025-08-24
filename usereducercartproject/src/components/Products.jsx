import React from "react";

function Products({ state, dispatch }) {
  console.log(state);

  function addToCart(product) {
    dispatch({ type: "ADD_TO_CART", payload: product });
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        width: "80%",
        backgroundColor: "#e5e0e0",
        justifyContent: "space-evenly",
        gap: "15px",
        margin: "10px",

      }}
    >
      {state.products.map((prod) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            border: "2px solid black",
            padding: "10px",
            width: "25%",
          }}
          key={prod.id}
        >
          <img src={prod.thumbnail} alt={prod.title} style={{height:"80%", width:"100%"}}></img>

          <div
            style={{
              display: "flex",
              alignContent: "center",
              justifyContent: "space-between",
              padding: "0px 5px",
            }}
          >
            <h4>{prod.title}</h4>
            <span
              style={{
                display: "flex",
                alignContent: "center",
                alignItems: "center",
              }}
            >
              {prod.price}
            </span>
          </div>

          {state.cart.find((cartItem) => cartItem.id === prod.id && cartItem.qty >0) ? (
            <button
              style={{
                padding: "5px",
                backgroundColor: "red",
                borderRadius: "5px",
                color: "white",
                width: "80%",
                alignItems: "center",
                margin: "auto",
              }}
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: prod.id })
              }
            >
              remove from cart
            </button>
          ) : (
            <button
              style={{
                padding: "5px",
                backgroundColor: "green",
                borderRadius: "5px",
                color: "white",
                width: "80%",
                alignItems: "center",
                margin: "auto",
              }}
              onClick={() =>
                addToCart({
                  id: prod.id,
                  title: prod.title,
                  thumbnail: prod.thumbnail,
                  price: prod.price,
                  qty: 1,
                })
              }
            >
              Add to cart
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default Products;
