import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { OTPInput } from '../components/OTPInput';
import { useTimer } from '../hooks/useTimer';
import { verifyOTP } from '../services/authService';
import { colors } from '../theme/colors';

export const OTPScreen = () => {
  const [otp, setOTP] = useState(['', '', '', '']);
  const [loading, setLoading] = useState(false);

  const { timeLeft, active, start } = useTimer(60);

  const fullOTP = otp.join('');

  const handleVerify = async () => {
    if (fullOTP.length !== 4) return Alert.alert('Error', 'Please enter all 4 digits');

    setLoading(true);
    const res = await verifyOTP(fullOTP);
    setLoading(false);

    Alert.alert(res.success ? 'Success' : 'Fail', res.message);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>

      <OTPInput value={otp} onChange={setOTP} />

      <TouchableOpacity style={styles.verifyBtn} onPress={handleVerify} disabled={loading}>
        {loading ? <ActivityIndicator /> : <Text style={styles.btnText}>Verify</Text>}
      </TouchableOpacity>

      <Text style={styles.timerText}>
        {active ? `Resend in: ${timeLeft}s` : 'You can now resend OTP'}
      </Text>

      <TouchableOpacity
        style={[styles.resendBtn, { opacity: active ? 0.5 : 1 }]}
        disabled={active}
        onPress={() => start()}
      >
        <Text style={styles.resendText}>Resend OTP</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.black,
  },
  verifyBtn: {
    marginTop: 20,
    backgroundColor: colors.primary,
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 10,
  },
  btnText: {
    color: colors.white,
    fontSize: 18,
  },
  timerText: {
    marginTop: 20,
    color: colors.gray,
    fontSize: 16,
  },
  resendBtn: {
    marginTop: 10,
    padding: 10,
  },
  resendText: {
    color: colors.primary,
    fontSize: 16,
  },
});