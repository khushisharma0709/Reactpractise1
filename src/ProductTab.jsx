import Product from "./Product";

export default function ProductTab(){
  let styles = {
  display: "flex",
  flexWrap: "wrap",
  margin: "5px",
  justifyContent: "center",
  alignItems: "center",
  gap: "20px",   
};

    return(
        <div style={styles}>
        <Product Title="Logitech Mx Mastrer" idx={0}/>
        <Product Title="Apple Pen (2nd Gen)" idx={1}/>
        <Product Title="Zebronic Zeb transformer" idx={2}/>
        <Product Title="Petronic Toad 23" idx={3}/>
        </div>
    );
}