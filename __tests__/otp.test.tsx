import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { OTPScreen } from '../src/screens/OTPScreen';


test('renders OTP inputs', () => {
const { getByTestId } = render(<OTPScreen />);
expect(getByTestId('otp-input-0')).toBeTruthy();
});


test('fills OTP and verifies', () => {
const { getByTestId, getByText } = render(<OTPScreen />);
fireEvent.changeText(getByTestId('otp-input-0'), '1');
fireEvent.changeText(getByTestId('otp-input-1'), '2');
fireEvent.changeText(getByTestId('otp-input-2'), '3');
fireEvent.changeText(getByTestId('otp-input-3'), '4');
expect(getByText('Verify')).toBeTruthy();
});