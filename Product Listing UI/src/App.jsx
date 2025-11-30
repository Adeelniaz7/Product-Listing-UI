import ProductCard from "./ProductCard";
import { products } from "./products";

function App(){
  return(
    <div className="app">
      <h1>Store Products</h1>
      <div className="grid">
        {products.map((p)=>(
          <ProductCard key={p.id} item={p} />
        ))}
      </div>
    </div>
  );
}
export default App
