import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Shared/Navbar';

const PaymentConfirmation: React.FC = () => {
  const { clearCart } = useAppContext();
  const location = useLocation();
  const purchasedItems = location.state?.purchasedItems || [];
  const navigate = useNavigate();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <>
      <Navbar />
      <Container>
        <ConfirmationBox>
          <CheckmarkIcon>✓</CheckmarkIcon>
          <Title>Payment Confirmed</Title>
          <SummaryTitle>Order Summary</SummaryTitle>
          <SummaryList>
            {purchasedItems.length === 0 ? (
              <li>No items found.</li>
            ) : (
              purchasedItems.map((item: any, idx: number) => (
                <li key={idx}>
                  {item.product.name}, {item.quantity} piece{item.quantity > 1 ? 's' : ''}, {item.selectedSize} Size
                </li>
              ))
            )}
          </SummaryList>
          <HomeButton to="/">Back to shopping</HomeButton>
        </ConfirmationBox>
      </Container>
    </>
  );
};

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 80px 100px;
`;

const ConfirmationBox = styled.div`
  text-align: center;
`;

const CheckmarkIcon = styled.div`
  font-size: 50px;
  color: #5ECE7B;
  border: 2px solid #5ECE7B;
  border-radius: 50%;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
`;

const Title = styled.h1`
  font-size: 32px;
  margin-bottom: 20px;
`;

const SummaryTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 16px;
`;

const SummaryList = styled.ul`
  list-style: none;
  padding: 0;
  margin-bottom: 32px;
  color: #222;
`;

const HomeButton = styled(Link)`
  display: inline-block;
  padding: 12px 24px;
  background-color: #5ECE7B;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  text-transform: uppercase;
`;

export default PaymentConfirmation;
