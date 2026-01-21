import "./Product.css";
import Price from "./Price";


 function Product({Title,idx}){
    let oldPrices=["12,452","5785","658743","7321"];
    let newPrices=["8,999","4432","56784","6467"];
    let Descriptions=[["8,000 DPI","5 programmable Buttons"],["intutive surface","designed for iPad Pro"],["designed for iPad Pro","intutive surface"],["wireless","optical Oreintation"]];
    let styles={
       width: "350px",
//   padding: "16px",
  minHeight: "130px",
  border: "2px solid black",
  borderRadius: "15px",
  textAlign: "center",
  boxSizing:"borderBox",
    };
    return(
        <div className="product" style={styles}>cd 
         <h2>{Title}</h2>
         <p>{Descriptions[idx][0]}</p>
        <p>{Descriptions[idx][1]}</p>

         <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    );
}

export default Product;