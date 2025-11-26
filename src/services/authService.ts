export const verifyOTP = async (otp: string): Promise<{ success: boolean; message: string }> => {
    console.log('Logging OTP:', otp);
    
    return new Promise((resolve) => {
    setTimeout(() => {
    const isValid = otp === '1234';
    resolve({ success: isValid, message: isValid ? 'OTP Verified' : 'Invalid OTP' });
    }, 1500);
    });
    };