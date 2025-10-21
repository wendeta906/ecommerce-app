import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Navbar from '../components/Shared/Navbar';
import Breadcrumbs from '../components/Shared/Breadcrumbs';

const ShippingInfoPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { cart, currency, exchangeRates } = state;
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    zipCode: '',
    country: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNumericChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numericValue = value.replace(/[^0-9]/g, '');
    setFormData({ ...formData, [name]: numericValue });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (Object.values(formData).some(value => value === '')) {
      alert('Please fill out all fields');
      return;
    }
    
    navigate('/shipping-method');
  };

  return (
    <>
      <Navbar />
      <Container>
        <MainContent>
          <Breadcrumbs currentStep="details" />
          <Title>Shipping Address</Title>
          <Form onSubmit={handleSubmit}>
            <BackLink type="button" onClick={() => navigate(-1)}>Back to cart</BackLink>
            <Input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
            <Input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            <Input name="phone" type="tel" placeholder="Phone Number" value={formData.phone} onChange={handleNumericChange} required />
            <Input name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
            <Input name="zipCode" placeholder="ZIP Code" value={formData.zipCode} onChange={handleNumericChange} required />
            <Input name="country" placeholder="Country" value={formData.country} onChange={handleChange} required />
            <Button type="submit">Go to shipping</Button>
          </Form>
        </MainContent>
        <OrderSummary>
          {cart.map(item => (
            <Item key={item.product.id}>
              <ItemImage src={item.product.image} alt={item.product.name} />
              <span>{item.product.name} (x{item.quantity})</span>
              <span>{(item.product.price * exchangeRates[currency]).toFixed(2)}</span>
            </Item>
          ))}
          <Total>
            <span>Total:</span>
            <span>{(cart.reduce((total, item) => total + item.product.price * item.quantity, 0) * exchangeRates[currency]).toFixed(2)}</span>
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
  max-width: 500px;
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

const Total = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  margin-top: 20px;
  padding-top: 10px;
  border-top: 1px solid #ccc;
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

export default ShippingInfoPage;
