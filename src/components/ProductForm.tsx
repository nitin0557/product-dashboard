import React, { useState } from "react";
import {
  Button,
  FormWrapper,
  Input,
  TextArea,
} from "../styles/ProductForm.style";

interface ProductFormProps {
  initialData?: {
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
  };
  onSubmit: (data: {
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
  }) => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  onSubmit,
}) => {
  const [formData, setFormData] = useState(
    initialData || {
      title: "",
      price: 0,
      description: "",
      category: "",
      image: "",
    }
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "price" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <FormWrapper onSubmit={handleSubmit}>
      <Input
        name="title"
        placeholder="Product Title"
        value={formData.title}
        onChange={handleChange}
      />
      <Input
        name="price"
        type="number"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
      />
      <TextArea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />
      <Input
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
      />
      <Input
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
      />
      <Button type="submit">Save Product</Button>
    </FormWrapper>
  );
};
