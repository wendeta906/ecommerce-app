import React from 'react';
import styled from 'styled-components';
import { useAppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';
import type { CartItem } from '../../types/types';

type CartOverlayProps = {
  isOpen: boolean;
  onClose: () => void;
};

const CartOverlay: React.FC<CartOverlayProps> = ({ isOpen, onClose }) => {
  const { state, updateQuantity, removeFromCart, addToCart } = useAppContext();
  const { cart, currency, exchangeRates } = state;

  if (!isOpen) return null;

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

  const handleSizeChange = (item: CartItem, newSize: string) => {
    removeFromCart(item.product.id, item.selectedSize);
    addToCart(item.product, newSize);
  };

  return (
    <Overlay onClick={onClose}>
      <CartContainer onClick={(e) => e.stopPropagation()}>
        <CartHeader>
          <CartTitle>My Bag, </CartTitle>
          <CartCount>{cart.reduce((sum, item) => sum + item.quantity, 0)} items</CartCount>
        </CartHeader>
        <CartItems>
          {cart.map((item) => (
            <CartItemContainer key={`${item.product.id}-${item.selectedSize}`}>
              <ItemInfo>
                <ItemName>{item.product.name}</ItemName>
                <ItemPrice>
                  {currencySymbol}
                  {(item.product.price * exchangeRates[currency]).toFixed(2)}
                </ItemPrice>
                <ItemSize>
                  Size:
                  <SizeSelector value={item.selectedSize} onChange={e => handleSizeChange(item, e.target.value)}>
                    {item.product.sizes.map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </SizeSelector>
                </ItemSize>
              </ItemInfo>
              <ItemQuantity>
                <QuantityButton onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}>
                  +
                </QuantityButton>
                <Quantity>{item.quantity}</Quantity>
                <QuantityButton onClick={() => updateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}>
                  -
                </QuantityButton>
              </ItemQuantity>
              <ItemImage src={item.product.image} alt={item.product.name} />
            </CartItemContainer>
          ))}
        </CartItems>
        <CartTotal>
          <TotalLabel>Total</TotalLabel>
          <TotalAmount>
            {currencySymbol} {formattedTotal}
          </TotalAmount>
        </CartTotal>
        <CartActions>
          <Link to="/cart">
            <ViewBagButton>VIEW BAG</ViewBagButton>
          </Link>
          <Link to="/shipping-info">
            <CheckoutButton>CHECK OUT</CheckoutButton>
          </Link>
        </CartActions>
      </CartContainer>
    </Overlay>
  );
};

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(57, 55, 72, 0.22);
  z-index: 100;
`;

const CartContainer = styled.div`
  position: absolute;
  right: 50px;
  top: 60px;
  width: 325px;
  padding: 32px 16px;
  background: white;
  max-height: 80vh;
  overflow-y: auto;
`;

const CartHeader = styled.div`
  display: flex;
  margin-bottom: 32px;
`;

const CartTitle = styled.h3`
  font-weight: 700;
  font-size: 16px;
  margin-right: 8px;
`;

const CartCount = styled.span`
  font-weight: 500;
  font-size: 16px;
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin-bottom: 32px;
`;

const CartItemContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 8px;
`;

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 140px;
`;

const ItemName = styled.p`
  font-weight: 300;
  font-size: 16px;
`;

const ItemPrice = styled.p`
  font-weight: 500;
  font-size: 16px;
`;

const ItemSize = styled.div`
  font-weight: 400;
  font-size: 14px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const SizeSelector = styled.select`
  margin-left: 6px;
  padding: 2px 8px;
  font-size: 14px;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const ItemQuantity = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
`;

const QuantityButton = styled.button`
  width: 24px;
  height: 24px;
  border: 1px solid #1D1F22;
  background: white;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Quantity = styled.span`
  font-weight: 500;
  font-size: 16px;
`;

const ItemImage = styled.img`
  width: 105px;
  height: 120px;
  object-fit: contain;
`;

const CartTotal = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 32px;
`

const TotalLabel = styled.p`
  font-weight: 500;
  font-size: 16px;
`;

const TotalAmount = styled.p`
  font-weight: 700;
  font-size: 16px;
`;

const CartActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
`;

const ViewBagButton = styled.button`
  width: 100%;
  padding: 13px 0;
  background: white;
  border: 1px solid #1D1F22;
  font-weight: 600;
  font-size: 14px;
  text-transform: uppercase;
  margin-bottom: 8px;
  cursor: pointer;
`;

const CheckoutButton = styled.button`
  width: 100%;
  padding: 13px 0;
  background: #5ECE7B;
  border: none;
  color: white;
  font-weight: 600;
  font-size: 14px;
  text-transform: uppercase;
  cursor: pointer;
`;

export default CartOverlay;