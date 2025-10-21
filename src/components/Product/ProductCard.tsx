import React, { useState } from 'react';
import styled from 'styled-components';
import { Product } from '../../types/types';
import { useAppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

type ProductCardProps = {
  product: Product;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { state, addToCart } = useAppContext();
  const { currency, exchangeRates } = state;

  const price = (product.price * exchangeRates[currency]).toFixed(2);
  const currencySymbol = {
    USD: '$',
    EUR: '€',
    JPY: '¥',
  }[currency];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart(product, product.sizes[0]); 
  };

  return (
    <CardContainer
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      inStock={product.inStock}
    >
      <Link to={`/product/${product.id}`}>
        <ImageContainer>
          <ProductImage src={product.image} alt={product.name} />
          {!product.inStock && <OutOfStockOverlay>OUT OF STOCK</OutOfStockOverlay>}
          {isHovered && product.inStock && (
            <AddToCartButton onClick={handleAddToCart}>🛒</AddToCartButton>
          )}
        </ImageContainer>
        <ProductName>{product.name}</ProductName>
        <ProductPrice>
          {currencySymbol} {price}
        </ProductPrice>
      </Link>
    </CardContainer>
  );
};

const CardContainer = styled.div<{ inStock?: boolean }>`
  position: relative;
  padding: 16px;
  transition: all 0.3s ease;
  opacity: ${({ inStock }) => (inStock === false ? 0.5 : 1)};

  &:hover {
    box-shadow: 0px 4px 35px rgba(168, 172, 176, 0.19);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 330px;
  overflow: hidden;
  margin-bottom: 24px;
`;

const OutOfStockOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8D8F9A;
  font-size: 24px;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const AddToCartButton = styled.button`
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 52px;
  height: 52px;
  background: #5ECE7B;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  font-size: 24px;
  cursor: pointer;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;

  ${CardContainer}:hover & {
    opacity: 1;
    transform: translateY(0);
  }
`;

const ProductName = styled.h3`
  font-weight: 300;
  font-size: 18px;
  margin-bottom: 8px;
`;

const ProductPrice = styled.p`
  font-weight: 500;
  font-size: 18px;
`;

export default ProductCard;