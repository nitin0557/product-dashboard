import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { fetchProducts, addProduct } from "../store/reducers/productSlice";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import { Pagination } from "../components/Pagination";
import { ProductForm } from "../components/ProductForm";
import styled from "@emotion/styled";
import { Modal } from "../lib/components/Modal";

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 30px;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

const Button = styled.button`
  padding: 8px 14px;
  background: #0070f3;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;

  &:hover {
    background: #0056b3;
  }

  &.secondary {
    background: #f5f5f5;
    color: #333;
    border: 1px solid #ccc;

    &:hover {
      background: #e0e0e0;
    }
  }
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin: 20px 0;
  width: 100%;
`;

const Select = styled.select`
  padding: 12px;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const ClearBtn = styled(Button)`
  background: #fff;
  padding: 12px;
  color: #333;
  border: 1px solid #ccc;

  &:hover {
    background: #f5f5f5;
  }
`;

const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error, search } = useSelector(
    (state: RootState) => state.products
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [category, setCategory] = useState("all");
  const [limit, setLimit] = useState(5);

  const indexOfLast = currentPage * limit;
  const indexOfFirst = indexOfLast - limit;

  // ✅ Combined filtering (category + search)
  const filteredItems = items
    .filter((p) =>
      category === "all" ? true : p.category === category
    )
    .filter((p) =>
      search ? p.title.toLowerCase().includes(search.toLowerCase()) : true
    );

  const currentItems = filteredItems.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddProduct = (data: {
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
  }) => {
    dispatch(addProduct(data));
    setIsModalOpen(false);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <Container>
      {/* 🔹 Header */}
      <Header>
        <Title>Product Dashboard</Title>
        <ButtonGroup>
          <Button onClick={() => setIsModalOpen(true)}>Add Product</Button>
          <Button
            className="secondary"
            onClick={() => dispatch(fetchProducts())}
          >
            Refresh
          </Button>
        </ButtonGroup>
      </Header>

      <Filters>
        <SearchBar />
        <Select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
          <option value="jewelery">Jewelery</option>
          <option value="electronics">Electronics</option>
        </Select>
        <ClearBtn onClick={() => setCategory("all")}>Clear</ClearBtn>

        {/* ✅ Items per page */}
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "14px", color: "#666" }}>Show</span>
          <Select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </Select>
          <span style={{ fontSize: "14px", color: "#666" }}>
            of {filteredItems.length} products
          </span>
        </div>
      </Filters>

      {/* 📦 Product List */}
      <ProductList products={currentItems} />

      {/* 📄 Pagination */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 30 }}>
        <Pagination
          currentPage={currentPage}
          totalPages={Math.ceil(filteredItems.length / limit)}
          onPageChange={(page) => setCurrentPage(page)}
        />
      </div>

      {/* 🆕 Add Product Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Add Product</h2>
        <ProductForm onSubmit={handleAddProduct} />
      </Modal>
    </Container>
  );
};

export default Dashboard;
