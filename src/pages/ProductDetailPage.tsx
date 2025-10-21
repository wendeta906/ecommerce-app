import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Shared/Navbar';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { state, addToCart } = useAppContext();
  const { products, currency, exchangeRates } = state;
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [mainImage, setMainImage] = useState<string>('');

  const product = products.find((p) => p.id === Number(id));

  useEffect(() => {
    if (product) {
      setMainImage(product.image);
    }
  }, [product]);

  if (!product) {
    return <div>Product not found</div>;
  }

  const price = (product.price * exchangeRates[currency]).toFixed(2);
  const currencySymbol = {
    USD: '$',
    EUR: '€',
    JPY: '¥',
  }[currency];

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart(product, selectedSize);
  };

  return (
    <>
      <Navbar />
      <Container>
        <Gallery>
          <Thumbnails>
            {(product.gallery || [product.image]).map(
              (img, index) => (
              <Thumbnail
                key={index}
                src={img}
                alt={`Thumbnail ${index}`}
                onClick={() => setMainImage(img)}
                active={mainImage === img}
              />
            )
          )}
          </Thumbnails>
          <MainImage src={mainImage} alt={product.name} />
        </Gallery>
        <ProductInfo>
          <Brand>{product.brand}</Brand>
          <Name>{product.name}</Name>
          <SizeSelector>
            <SizeLabel>SIZE:</SizeLabel>
            <SizeOptions>
              {product.sizes.map((size) => (
                <SizeOption
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  selected={selectedSize === size}
                >
                  {size}
                </SizeOption>
              ))}
            </SizeOptions>
          </SizeSelector>
          <Price>
            <PriceLabel>PRICE:</PriceLabel>
            {currencySymbol} {price}
          </Price>
          <AddToCartButton onClick={handleAddToCart} disabled={!product.inStock}>
            {product.inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
          </AddToCartButton>
          <Description
            dangerouslySetInnerHTML={{ __html: product.description || '' }}
          />
        </ProductInfo>
      </Container>
    </>
  );
};

const Container = styled.div`
  display: flex;
  padding: 80px 100px;
  gap: 100px;
`;

const Gallery = styled.div`
  display: flex;
  gap: 40px;
  width: 60%;
`;

const Thumbnails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 80px;
`;

const Thumbnail = styled.img<{ active: boolean }>`
  width: 100%;
  height: 80px;
  object-fit: cover;
  cursor: pointer;
  border: ${({ active }) => (active ? '1px solid #5ECE7B' : 'none')};
  opacity: ${({ active }) => (active ? 1 : 0.7)};
  transition: all 0.3s ease;

  &:hover {
    opacity: 1;
  }
`;

const MainImage = styled.img`
  width: calc(100% - 120px);
  height: 511px;
  object-fit: contain;
`;

const ProductInfo = styled.div`
  width: 40%;
  display: flex;
  flex-direction: column;
`;

const Brand = styled.h2`
  font-weight: 600;
  font-size: 30px;
  margin-bottom: 16px;
`;

const Name = styled.h2`
  font-weight: 400;
  font-size: 30px;
  margin-bottom: 43px;
`;

const SizeSelector = styled.div`
  margin-bottom: 30px;
`;

const SizeLabel = styled.p`
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 700;
  font-size: 18px;
  text-transform: uppercase;
  margin-bottom: 10px;
`;

const SizeOptions = styled.div`
  display: flex;
  gap: 12px;
`;

const SizeOption = styled.button<{ selected: boolean }>`
  width: 63px;
  height: 45px;
  border: 1px solid ${({ selected }) => (selected ? '#5ECE7B' : '#1D1F22')};
  background: ${({ selected }) => (selected ? '#1D1F22' : 'transparent')};
  color: ${({ selected }) => (selected ? 'white' : '#1D1F22')};
  font-family: 'Source Sans Pro', sans-serif;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #1D1F22;
    color: white;
  }
`;

const Price = styled.div`
  font-weight: 700;
  font-size: 24px;
  margin: 30px 0;
`;

const PriceLabel = styled.p`
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 700;
  font-size: 18px;
  text-transform: uppercase;
  margin-bottom: 10px;
`;

const AddToCartButton = styled.button`
  width: 100%;
  padding: 16px;
  background: #5ECE7B;
  color: white;
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  border: none;
  margin-bottom: 40px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #4db368;
  }

  &:disabled {
    background: #A6A6A6;
    cursor: not-allowed;
  }
`;

const Description = styled.div`
  font-family: 'Roboto', sans-serif;
  font-weight: 400;
  font-size: 16px;
  line-height: 1.6;
`;

export default ProductDetailPage;