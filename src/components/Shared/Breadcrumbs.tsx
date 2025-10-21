import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const steps = [
  { label: 'Cart', path: '/cart' },
  { label: 'Details', path: '/shipping-info' },
  { label: 'Shipping', path: '/shipping-method' },
  { label: 'Payment', path: '/checkout' },
];

type BreadcrumbsProps = {
  currentStep: 'cart' | 'details' | 'shipping' | 'payment';
};

const stepIndex = {
  cart: 0,
  details: 1,
  shipping: 2,
  payment: 3,
};

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ currentStep }) => {
  const currentIdx = stepIndex[currentStep];
  return (
    <BreadcrumbsContainer>
      {steps.map((step, idx) => (
        <React.Fragment key={step.label}>
          {idx < currentIdx ? (
            <StepLink to={step.path}>{step.label}</StepLink>
          ) : idx === currentIdx ? (
            <StepActive>{step.label}</StepActive>
          ) : (
            <StepInactive>{step.label}</StepInactive>
          )}
          {idx < steps.length - 1 && <Chevron>›</Chevron>}
        </React.Fragment>
      ))}
    </BreadcrumbsContainer>
  );
};

const BreadcrumbsContainer = styled.nav`
  display: flex;
  align-items: center;
  margin-bottom: 40px;
`;

const StepLink = styled(Link)`
  color: #5ECE7B;
  font-weight: 600;
  text-decoration: none;
  font-size: 20px;
  &:hover {
    text-decoration: underline;
  }
`;

const StepActive = styled.span`
  color: #1D1F22;
  font-weight: 700;
  font-size: 20px;
`;

const StepInactive = styled.span`
  color: #8D8F9A;
  font-weight: 600;
  font-size: 20px;
`;

const Chevron = styled.span`
  margin: 0 16px;
  color: #8D8F9A;
  font-size: 20px;
`;

export default Breadcrumbs; 