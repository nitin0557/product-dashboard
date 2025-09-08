import React, { useState } from "react";
import { Product } from "../utils/types";
import {
  Card,
  Image,
  Title,
  Price,
  Actions,
  Button,
  Description,
} from "../styles/ProductCard.style";
import { ProductForm } from "./ProductForm";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store/store"; // ✅ import AppDispatch
import { updateProduct, deleteProduct } from "../store/reducers/productSlice";
import { Modal } from "../lib/components/Modal";

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch<AppDispatch>(); // ✅ typed dispatch

  const handleEdit = (data: {
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
  }) => {
    dispatch(updateProduct({ id: product.id, ...data }));
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${product.title}"?`)) {
      dispatch(deleteProduct(product.id)); 
    }
  };

  return (
    <>
      <Card>
        <Image src={product.image} alt={product.title} />
        <Title>{product.title}</Title>
        <p>{product.category}</p>
        <Price>${product.price}</Price>
        <Description>{product.description}</Description>
        <Actions>
          <Button onClick={() => setIsModalOpen(true)}>Edit</Button>
          <Button onClick={handleDelete} style={{ backgroundColor: "#d9534f" }}>
            Delete
          </Button>
        </Actions>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="edit-title">Edit Product: {product.title}</h2>
        <ProductForm initialData={product} onSubmit={handleEdit} />
      </Modal>
    </>
  );
};

export default ProductCard;
