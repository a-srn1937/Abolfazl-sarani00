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
import IconButton from '@mui/material/IconButton';
import CardContent from '@mui/material/CardContent';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const AdminLoginSchema = zod.object({
  email: zod.string().min(1, 'ایمیل الزامی است').email('فرمت ایمیل صحیح نیست'),
  password: zod.string().min(6, 'رمز عبور حداقل 6 کاراکتر است'),
});

// ----------------------------------------------------------------------

export function AdminLoginView() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(AdminLoginSchema),
  });

  const onSubmit = async (data) => {
    try {
      setError('');
      console.log('Admin login:', data);

      // TODO: API call for admin login
      // Mock: ایمیل admin@feedback.com و پسورد admin123
      if (data.email === 'admin@feedback.com' && data.password === 'admin123') {
        router.push(paths.feedback.root);
      } else {
        setError('ایمیل یا رمز عبور اشتباه است');
      }
    } catch (err) {
      console.error('Error logging in:', err);
      setError('خطا در ورود، لطفاً دوباره تلاش کنید');
    }
  };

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
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                mb: 2,
              }}
            >
              <Iconify icon="solar:shield-user-bold" width={32} />
            </Box>
            <Typography variant="h4" sx={{ mb: 1 }}>
              ورود ادمین
            </Typography>
            <Typography variant="body2" color="text.secondary">
              با ایمیل و رمز عبور وارد شوید
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="ایمیل"
                type="email"
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Iconify icon="solar:letter-bold" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="رمز عبور"
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Iconify icon="solar:lock-password-bold" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                fullWidth
                size="large"
                type="submit"
                variant="contained"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'در حال ورود...' : 'ورود'}
              </Button>
            </Stack>
          </form>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              💡 Demo: admin@feedback.com / admin123
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
