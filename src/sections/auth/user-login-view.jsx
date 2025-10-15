'use client';

import { z as zod } from 'zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const PhoneSchema = zod.object({
  phone: zod
    .string()
    .min(1, 'شماره موبایل الزامی است')
    .regex(/^09[0-9]{9}$/, 'فرمت شماره موبایل صحیح نیست'),
});

const OTPSchema = zod.object({
  code: zod.string().min(4, 'کد تأیید 4 رقمی است').max(4, 'کد تأیید 4 رقمی است'),
});

// ----------------------------------------------------------------------

export function UserLoginView() {
  const router = useRouter();
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const phoneForm = useForm({
    resolver: zodResolver(PhoneSchema),
  });

  const otpForm = useForm({
    resolver: zodResolver(OTPSchema),
  });

  const handleSendOTP = async (data) => {
    try {
      setError('');
      console.log('Sending OTP to:', data.phone);
      
      // TODO: API call to send OTP
      setPhoneNumber(data.phone);
      setStep('otp');
    } catch (err) {
      console.error('Error sending OTP:', err);
      setError('خطا در ارسال کد، لطفاً دوباره تلاش کنید');
    }
  };

  const handleVerifyOTP = async (data) => {
    try {
      setError('');
      console.log('Verifying OTP:', data.code, 'for phone:', phoneNumber);
      
      // TODO: API call to verify OTP
      // Mock: کد 1234 صحیح است
      if (data.code === '1234') {
        router.push(paths.feedback.root);
      } else {
        setError('کد وارد شده اشتباه است');
      }
    } catch (err) {
      console.error('Error verifying OTP:', err);
      setError('خطا در تأیید کد، لطفاً دوباره تلاش کنید');
    }
  };

  const renderPhoneStep = () => (
    <form onSubmit={phoneForm.handleSubmit(handleSendOTP)}>
      <Stack spacing={3}>
        <TextField
          fullWidth
          label="شماره موبایل"
          placeholder="09123456789"
          {...phoneForm.register('phone')}
          error={!!phoneForm.formState.errors.phone}
          helperText={phoneForm.formState.errors.phone?.message}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="solar:phone-bold" />
              </InputAdornment>
            ),
          }}
        />

        <Button
          fullWidth
          size="large"
          type="submit"
          variant="contained"
          disabled={phoneForm.formState.isSubmitting}
        >
          {phoneForm.formState.isSubmitting ? 'در حال ارسال...' : 'ارسال کد تأیید'}
        </Button>
      </Stack>
    </form>
  );

  const renderOTPStep = () => (
    <>
      <Box sx={{ mb: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          کد تأیید به شماره <strong>{phoneNumber}</strong> ارسال شد
        </Typography>
        <Button
          variant="text"
          size="small"
          onClick={() => setStep('phone')}
          sx={{ mt: 1 }}
        >
          تغییر شماره
        </Button>
      </Box>

      <form onSubmit={otpForm.handleSubmit(handleVerifyOTP)}>
        <Stack spacing={3}>
          <TextField
            fullWidth
            label="کد تأیید"
            placeholder="1234"
            inputProps={{ maxLength: 4, style: { textAlign: 'center', fontSize: 24 } }}
            {...otpForm.register('code')}
            error={!!otpForm.formState.errors.code}
            helperText={otpForm.formState.errors.code?.message}
          />

          <Button
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            disabled={otpForm.formState.isSubmitting}
          >
            {otpForm.formState.isSubmitting ? 'در حال تأیید...' : 'تأیید و ورود'}
          </Button>

          <Button variant="outlined" fullWidth onClick={() => setStep('phone')}>
            ارسال مجدد کد
          </Button>
        </Stack>
      </form>
    </>
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 2,
      }}
    >
      <Card sx={{ maxWidth: 480, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 2,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'success.lighter',
                color: 'success.main',
                mb: 2,
              }}
            >
              <Iconify icon="solar:user-circle-bold" width={32} />
            </Box>
            <Typography variant="h4" sx={{ mb: 1 }}>
              {step === 'phone' ? 'ورود کاربر' : 'تأیید شماره'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {step === 'phone'
                ? 'شماره موبایل خود را وارد کنید'
                : 'کد 4 رقمی ارسال شده را وارد کنید'}
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {step === 'phone' ? renderPhoneStep() : renderOTPStep()}

          {step === 'phone' && (
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                💡 Demo: 09123456789 / کد: 1234
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
