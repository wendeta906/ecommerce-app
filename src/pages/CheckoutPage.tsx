import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Shared/Navbar';
import Breadcrumbs from '../components/Shared/Breadcrumbs';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { cart, currency, exchangeRates, shippingCost } = state;
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });

  const handleNumericInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = value.replace(/[^0-9]/g, '');
    setCardDetails({ ...cardDetails, [name]: numericValue });
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.values(cardDetails).some(value => value === '')) {
      alert('Please fill out all card details');
      return;
    }
    
    setTimeout(() => {
      navigate('/confirmation', { state: { purchasedItems: cart } });
    }, 1000);
  };
  
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear + i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  const subTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const convertedSubTotal = subTotal * exchangeRates[currency];
  const total = convertedSubTotal + ((shippingCost || 0) * exchangeRates[currency]);
  const currencySymbol = { USD: '$', EUR: '€', JPY: '¥' }[currency];

  return (
    <>
      <Navbar />
      <Container>
        <MainContent>
          <Breadcrumbs currentStep="payment" />
          <Title>Payment</Title>
          <Form onSubmit={handleSubmit}>
            <BackLink type="button" onClick={() => navigate(-1)}>Back to shipping</BackLink>
            <PaymentMethod>Credit Card</PaymentMethod>
            <Input 
              name="cardNumber" 
              placeholder="Card Number" 
              value={cardDetails.cardNumber}
              onChange={handleNumericInputChange} 
              required 
            />
            <ExpiryDateContainer>
              <Select name="expiryMonth" value={cardDetails.expiryMonth} onChange={handleSelectChange} required>
                <option value="" disabled>Month</option>
                {months.map(month => <option key={month} value={month}>{month}</option>)}
              </Select>
              <Select name="expiryYear" value={cardDetails.expiryYear} onChange={handleSelectChange} required>
                <option value="" disabled>Year</option>
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </Select>
            </ExpiryDateContainer>
            <Input 
              name="cvv" 
              placeholder="CVV" 
              value={cardDetails.cvv}
              onChange={handleNumericInputChange}
              maxLength={3}
              required 
            />
            <Button type="submit">Pay Now</Button>
          </Form>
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
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const PaymentMethod = styled.div`
  background: #f5f5f5;
  padding: 15px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Input = styled.input`
  padding: 12px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

const Button = styled.button`
  padding: 12px;
  background-color: #5ECE7B;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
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

const Total = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  margin-top: 20px;
  padding-top: 10px;
  border-top: 1px solid #ccc;
`;

const ExpiryDateContainer = styled.div`
  display: flex;
  gap: 10px;
`;

const Select = styled.select`
  padding: 12px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  flex: 1;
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

export default CheckoutPage;
