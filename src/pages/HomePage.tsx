import React from 'react';
import styled from 'styled-components';
import ProductCard from '../components/Product/ProductCard';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Shared/Navbar';

const HomePage: React.FC = () => {
  const { state } = useAppContext();
  const { products, currentCategory } = state;

  const filteredProducts = products.filter(
    (product) => product.category === currentCategory
  );

  return (
    <>
      <Navbar />
      <Container>
        <CategoryTitle>{currentCategory.toUpperCase()}</CategoryTitle>
        <ProductsGrid>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductsGrid>
      </Container>
    </>
  );
};

const Container = styled.div`
  padding: 80px 100px;
`;

const CategoryTitle = styled.h1`
  font-size: 42px;
  font-weight: 400;
  text-transform: uppercase;
  margin-bottom: 60px;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 40px;
`;

export default HomePage;