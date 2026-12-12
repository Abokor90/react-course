import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Bread", price: 10 },
  { id: 2, name: "Milk", price: 20 },
  { id: 3, name: "Rice", price: 30 }
];

function Products() {
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          <Link to={"/products/" + product.id}>{product.name}</Link>
        </li>
      ))}
    </ul>
  );
}

export default Products;