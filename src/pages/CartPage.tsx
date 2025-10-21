import React, { useState } from 'react';
import styled from 'styled-components';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Shared/Navbar';
import { Link } from 'react-router-dom';
import womenLongSweater from '../assets/images/women-long-sweater.jpg';

const CartPage: React.FC = () => {
  const { state, updateQuantity } = useAppContext();
  const { cart, currency, exchangeRates } = state;
  const [imageIndex, setImageIndex] = useState<{ [key: string]: number }>({});

  const handleImageSlide = (productId: number, direction: 'next' | 'prev') => {
    const item = cart.find(i => i.product.id === productId);
    if (!item || !item.product.gallery) return;

    const galleryLength = item.product.gallery.length;
    const currentIndex = imageIndex[productId] || 0;

    let nextIndex: number;
    if (direction === 'next') {
      nextIndex = (currentIndex + 1) % galleryLength;
    } else {
      nextIndex = (currentIndex - 1 + galleryLength) % galleryLength;
    }

    setImageIndex(prev => ({ ...prev, [productId]: nextIndex }));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const formattedTotal = (totalPrice * exchangeRates[currency]).toFixed(2);
  const currencySymbol = {
    USD: '$',
    EUR: '€',
    JPY: '¥',
  }[currency];

  return (
    <>
      <Navbar />
      <Container>
        <Title>CART</Title>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <CartItems>
            {cart.map((item) => (
              <CartItem key={`${item.product.id}-${item.selectedSize}`}>
                <ItemInfo>
                  <Brand>{item.product.brand}</Brand>
                  <Name>{item.product.name}</Name>
                  <Price>
                    {currencySymbol}
                    {(item.product.price * exchangeRates[currency]).toFixed(2)}
                  </Price>
                  <Size>Size: {item.selectedSize}</Size>
                </ItemInfo>
                <QuantityControl>
                  <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}>+</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}>-</button>
                </QuantityControl>
                <ImageContainer>
                  <ItemImage 
                    src={item.product.gallery ? item.product.gallery[imageIndex[item.product.id] || 0] : item.product.image} 
                    alt={item.product.name} 
                  />
                  {item.product.gallery && item.product.gallery.length > 1 && (
                    <ImageSlider>
                      <button onClick={() => handleImageSlide(item.product.id, 'prev')}>{'<'}</button>
                      <button onClick={() => handleImageSlide(item.product.id, 'next')}>{'>'}</button>
                    </ImageSlider>
                  )}
                </ImageContainer>
              </CartItem>
            ))}
             <OrderSummary>
                <SummaryRow>
                    <span>Quantity:</span>
                    <span>{cart.reduce((total, item) => total + item.quantity, 0)}</span>
                </SummaryRow>
                <SummaryRow>
                    <span>Total:</span>
                    <span>{currencySymbol}{formattedTotal}</span>
                </SummaryRow>
             </OrderSummary>
            <CheckoutButton to="/shipping-info">CONTINUE</CheckoutButton>
          </CartItems>
        )}
      </Container>
    </>
  );
};

const Container = styled.div`
  padding: 80px 100px;
`;

const Title = styled.h1`
  font-weight: 700;
  font-size: 32px;
  text-transform: uppercase;
  margin-bottom: 55px;
  border-bottom: 1px solid #e5e5e5;
  padding-bottom: 55px;
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
`;

const CartItem = styled.div`
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #e5e5e5;
  padding: 20px 0;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const Brand = styled.p`
  font-weight: 600;
  font-size: 30px;
  margin-bottom: 16px;
`;

const Name = styled.p`
  font-weight: 400;
  font-size: 30px;
  margin-bottom: 20px;
`;

const Price = styled.p`
  font-weight: 700;
  font-size: 24px;
  margin-bottom: 20px;
`;

const Size = styled.p`
  font-weight: 700;
  font-size: 18px;
`;

const QuantityControl = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 10px;

  button {
    width: 45px;
    height: 45px;
    font-size: 24px;
    border: 1px solid #1d1f22;
    background: white;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 141px;
  height: 185px;
`;

const ItemImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const ImageSlider = styled.div`
  position: absolute;
  bottom: 10px;
  right: 10px;
  display: flex;
  gap: 5px;

  button {
    background: rgba(0,0,0,0.7);
    color: white;
    border: none;
    width: 24px;
    height: 24px;
  }
`;

const OrderSummary = styled.div`
  margin-top: 32px;
  width: 280px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 24px;
  margin-bottom: 8px;
`;

const CheckoutButton = styled(Link)`
  display: block;
  width: 280px;
  padding: 16px 32px;
  background: #5ece7b;
  color: white;
  text-align: center;
  text-transform: uppercase;
  font-weight: 600;
  margin-top: 16px;
  text-decoration: none;
`;

export default CartPage;
