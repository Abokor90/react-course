import { useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Bread", price: 10 },
  { id: 2, name: "Milk", price: 20 },
  { id: 3, name: "Rice", price: 30 }
];


function ProductDetail() {
  const params = useParams();

  const product = products.find((product) => product.id === Number(params.id));

  if (!product) {
    return <p>Product not found</p>
  }

  return (
    <div>
      <h2>Name: {product.name}</h2>
      <p>Price: {product.price}</p>
    </div>
  );
}

export default ProductDetail;