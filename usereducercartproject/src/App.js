
import { useEffect, useReducer } from 'react';
import './App.css';
import axios from "axios";
import Products from './components/Products';
import Cart from './components/Cart';
import cartReducer from './reducers/CartReducer';
function App() {

  const [state,dispatch] = useReducer(cartReducer,{products:[], cart:[]});


useEffect(()=>{
  fetchProducts();
},[]);

 async function fetchProducts(){
  try {
     let data = await axios.get('https://dummyjson.com/products');
       dispatch({type:'SET_PRODUCTS',payload:data.data.products});
        console.log(data.data.products);
  } catch (error) {
     console.log("we got an errrora ", error);
  }
     

   

    
 }

  return (
    <div className="App" style={{display:"flex"}}>
         <Products state={state} dispatch={dispatch} ></Products>
         <Cart state={state} dispatch={dispatch} ></Cart>
    </div>
  );
}

export default App;
