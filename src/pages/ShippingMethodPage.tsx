import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Shared/Navbar';
import Breadcrumbs from '../components/Shared/Breadcrumbs';

const shippingOptions = [
  { id: 'standard', name: 'Standard Shipping (5-7 business days)', costUSD: 5.00 },
  { id: 'express', name: 'Express Shipping (1-3 business days)', costUSD: 15.00 }
];

const ShippingMethodPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, setShippingMethod } = useAppContext();
  const { cart, currency, exchangeRates, shippingCost } = state;
  const [selected, setSelected] = useState('');

  const handleSelect = (method: string, costUSD: number) => {
    setSelected(method);
    setShippingMethod(method, costUSD);
  };

  const handleSubmit = () => {
    if (!selected) {
      alert('Please select a shipping method');
      return;
    }
    navigate('/checkout');
  };

  const subTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const convertedSubTotal = subTotal * exchangeRates[currency];
  const total = convertedSubTotal + ((shippingCost || 0) * exchangeRates[currency]);
  const currencySymbol = { USD: '$', EUR: '€', JPY: '¥' }[currency];

  return (
    <>
      <Navbar />
      <Container>
        <MainContent>
          <Breadcrumbs currentStep="shipping" />
          <Title>Shipping Method</Title>
          {shippingOptions.map(option => (
            <Option 
              key={option.id}
              selected={selected === option.id} 
              onClick={() => handleSelect(option.id, option.costUSD)}>
              <p>{option.name}</p>
              <p>{currencySymbol}{(option.costUSD * exchangeRates[currency]).toFixed(2)}</p>
            </Option>
          ))}
          <BackLink type="button" onClick={() => navigate(-1)}>Back to details</BackLink>
          <Button onClick={handleSubmit}>Go to payment</Button>
        </MainContent>
        <OrderSummary>
          {cart.map(item => (
            <Item key={item.product.id}>
              <ItemImage src={item.product.image} alt={item.product.name} />
              <span>{item.product.name} (x{item.quantity})</span>
              <span>{currencySymbol}{(item.product.price * exchangeRates[currency]).toFixed(2)}</span>
            </Item>
          ))}
          <SummarySection>
            <SummaryRow>
              <span>Subtotal:</span>
              <span>{currencySymbol}{convertedSubTotal.toFixed(2)}</span>
            </SummaryRow>
            <SummaryRow>
              <span>Shipping:</span>
              <span>{currencySymbol}{((shippingCost || 0) * exchangeRates[currency]).toFixed(2)}</span>
            </SummaryRow>
          </SummarySection>
          <Total>
            <span>Total:</span>
            <span>{currencySymbol}{total.toFixed(2)}</span>
          </Total>
        </OrderSummary>
      </Container>
    </>
  );
};

const Container = styled.div`
  display: flex;
  padding: 80px 100px;
  gap: 100px;
`;

const MainContent = styled.div`
  flex: 2;
`;

const Title = styled.h1`
  font-size: 32px;
  margin-bottom: 40px;
  cursor: pointer;
  width: 100%;
  text-transform: uppercase;
`;

const OrderSummary = styled.div`
  flex: 1;
  background: #F7F7F7;
  padding: 20px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const ItemImage = styled.img`
  width: 50px;
  height: 50px;
  object-fit: cover;
`;

const SummarySection = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ccc;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
`;

const Total = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  margin-top: 20px;
  padding-top: 10px;
  border-top: 1px solid #ccc;
`;

const Option = styled.div<{ selected: boolean }>`
  display: flex;
  justify-content: space-between;
  padding: 20px;
  border: 1px solid ${({ selected }) => (selected ? '#5ECE7B' : '#ccc')};
  border-radius: 4px;
  margin-bottom: 20px;
  cursor: pointer;
`;

const Button = styled.button`
  padding: 12px;
  background-color: #5ECE7B;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  width: 100%;
`;

const BackLink = styled.button`
  color: #5ECE7B;
  text-decoration: underline;
  background: none;
  border: none;
  font-size: 16px;
  margin-bottom: 24px;
  cursor: pointer;
  text-align: left;
  display: block;
`;

export default ShippingMethodPage;
