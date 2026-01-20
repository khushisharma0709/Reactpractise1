import "./Product.css";
import Price from "./Price";
 function Product({Title}){
    return(
        <div className="product">
         <h1>{Title}</h1>
         <h3>Description</h3>
         <Price/>
        </div>
    );
}

export default Product;