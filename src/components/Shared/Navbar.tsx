import React, { useState } from 'react';
import styled from 'styled-components';
import { useAppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import CartOverlay from '../Cart/CartOverlay';
import { ReactComponent as LogoIcon } from '../../assets/images/logo.svg';

const Navbar: React.FC = () => {
  const { state, setCategory, setCurrency } = useAppContext();
  const { cart, currentCategory, currency } = state;
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCurrencySwitcherOpen, setCurrencySwitcherOpen] = useState(false);

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const currencyOptions = [
    { code: 'USD', symbol: '$' },
    { code: 'EUR', symbol: '€' },
    { code: 'JPY', symbol: '¥' },
  ];

  const selectedCurrency = currencyOptions.find(opt => opt.code === currency);

  const handleCurrencyChange = (newCurrency: 'USD' | 'EUR' | 'JPY') => {
    setCurrency(newCurrency);
    setCurrencySwitcherOpen(false);
  };

  return (
    <NavContainer>
      <Categories>
        <CategoryItem
          active={currentCategory === 'women'}
          onClick={() => setCategory('women')}
        >
          <Link to="/">WOMEN</Link>
        </CategoryItem>
        <CategoryItem
          active={currentCategory === 'men'}
          onClick={() => setCategory('men')}
        >
          <Link to="/">MEN</Link>
        </CategoryItem>
        <CategoryItem
          active={currentCategory === 'kids'}
          onClick={() => setCategory('kids')}
        >
          <Link to="/">KIDS</Link>
        </CategoryItem>
      </Categories>
      <LogoContainer>
        <LogoIcon />
      </LogoContainer>
      <RightSection>
        <CurrencyButton onClick={() => setCurrencySwitcherOpen(!isCurrencySwitcherOpen)}>
          {selectedCurrency?.symbol}
          <ArrowIcon open={isCurrencySwitcherOpen}>^</ArrowIcon>
        </CurrencyButton>
        {isCurrencySwitcherOpen && (
          <CurrencyDropdown>
            {currencyOptions.map(opt => (
              <CurrencyOption key={opt.code} onClick={() => handleCurrencyChange(opt.code as any)}>
                <CurrencyFlex>
                  <span className="symbol">{opt.symbol}</span>
                  <span className="code">{opt.code}</span>
                </CurrencyFlex>
              </CurrencyOption>
            ))}
          </CurrencyDropdown>
        )}
        <CartButton onClick={() => setIsCartOpen(!isCartOpen)}>
          🛒 {totalItems > 0 && <CartCount>{totalItems}</CartCount>}
        </CartButton>
      </RightSection>
      <CartOverlay isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </NavContainer>
  );
};

const NavContainer = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 100px;
  height: 80px;
  border-bottom: 1px solid #e5e5e5;
  position: relative;
  z-index: 101;
`;

const Categories = styled.ul`
  display: flex;
  gap: 32px;
  height: 100%;
`;

const CategoryItem = styled.li<{ active: boolean }>`
  display: flex;
  align-items: center;
  font-weight: ${({ active }) => (active ? '600' : '400')};
  text-transform: uppercase;
  border-bottom: ${({ active }) => (active ? '2px solid #5ECE7B' : 'none')};
  cursor: pointer;

  a {
    color: ${({ active }) => (active ? '#5ECE7B' : 'inherit')};
    text-decoration: none;
    height: 100%;
    display: flex;
    align-items: center;
  }
`;

const LogoContainer = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 22px;
  position: relative;
`;

const CurrencyButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
`;

const ArrowIcon = styled.span<{ open: boolean }>`
  display: inline-block;
  margin-left: 5px;
  transform: ${({ open }) => (open ? 'rotate(0deg)' : 'rotate(180deg)')};
  transition: transform 0.2s;
`;

const CurrencyDropdown = styled.div`
  position: absolute;
  top: 30px;
  right: 50px;
  background: white;
  box-shadow: 0px 4px 35px rgba(168, 172, 176, 0.19);
  padding: 10px 0;
  z-index: 102;
`;

const CurrencyOption = styled.div`
  padding: 10px 20px;
  cursor: pointer;
  &:hover {
    background: #f5f5f5;
  }
`;

const CurrencyFlex = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 70px;
  .symbol {
    width: 18px;
    display: inline-block;
    text-align: right;
  }
  .code {
    margin-left: 8px;
    font-family: inherit;
  }
`;

const CartButton = styled.button`
  position: relative;
  font-size: 18px;
  background: none;
  border: none;
  cursor: pointer;
`;

const CartCount = styled.span`
  position: absolute;
  top: -10px;
  right: -10px;
  background: #1D1F22;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
`;

export default Navbar;