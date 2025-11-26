import React, { useRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export const OTPInput = ({ value, onChange }: { value: string[]; onChange: (val: string[]) => void }) => {
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    if (/\d/.test(text) || text === '') {
      const newOTP = [...value];
      newOTP[index] = text;
      onChange(newOTP);

      if (text && index < 3) inputs.current[index + 1]?.focus();
      if (!text && index > 0) inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: any) => {
    const pasted = event.nativeEvent.text;
    if (/^\d{4}$/.test(pasted)) {
      const arr = pasted.split('');
      onChange(arr);
      inputs.current[3]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      {value.map((digit, i) => (
        <TextInput
          key={i}
          ref={(ref) => (inputs.current[i] = ref)}
          testID={`otp-input-${i}`}
          maxLength={1}
          keyboardType="number-pad"
          value={digit}
          onChangeText={(txt) => handleChange(txt, i)}
          onSubmitEditing={() => i < 3 && inputs.current[i + 1]?.focus()}
          onKeyPress={handlePaste}
          style={styles.box}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    alignSelf: 'center',
    marginVertical: 20,
  },
  box: {
    width: 55,
    height: 55,
    borderWidth: 2,
    borderColor: colors.primary,
    textAlign: 'center',
    fontSize: 24,
    borderRadius: 10,
    color: colors.black,
  },
});