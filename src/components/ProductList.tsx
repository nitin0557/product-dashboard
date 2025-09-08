import React from "react";
import ProductCard from "./ProductCard";
import styled from "@emotion/styled";
import { Product } from "../utils/types";

interface Props {
  products: Product[];
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr); 
  gap: 20px;
`;

const ProductList: React.FC<Props> = ({ products }) => {
  return (
    <Grid>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Grid>
  );
};

export default ProductList;
