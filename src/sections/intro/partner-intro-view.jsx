'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { QUESTION_TYPES } from 'src/config/questions';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function PartnerIntroView() {
  const router = useRouter();

  const steps = [
    {
      icon: 'solar:pen-bold',
      title: 'پاسخ به سوالات',
      description: 'ابتدا به چند پرسش پاسخ میدهی',
    },
    {
      icon: 'solar:heart-bold',
      title: 'دعوت پارتنر',
      description: 'از پارتنرت میخواهی که او هم به این سوالات پاسخ دهد',
    },
    {
      icon: 'solar:documents-bold',
      title: 'دریافت گزارش',
      description: 'گزارش تحلیلی از سه جنبه کلیدی دریافت می‌کنید',
    },
  ];

  const reportItems = [
    'شناختی که تو از پارتنرت داری',
    'شناختی که او از تو دارد',
    'نقاطی که در آن شبیه به هم فکر می‌کنید',
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #FFF5F7 0%, #FFE5EA 100%)',
        py: 8,
      }}
    >
      <Container maxWidth="md">
        {/* Header */}
        <Stack alignItems="center" spacing={3} sx={{ mb: 6 }}>
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #FF6B9D 0%, #C9184A 100%)',
              boxShadow: '0 8px 24px rgba(255, 107, 157, 0.3)',
            }}
          >
            <Iconify icon="solar:heart-bold" width={50} sx={{ color: 'white' }} />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: '#343D46',
              textAlign: 'center',
            }}
          >
            آینه دوطرفه: تو و پارتنرت
          </Typography>
        </Stack>

        {/* محتوای اصلی */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(52, 61, 70, 0.08)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Stack spacing={3}>
              <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8 }}>
                گاهی فکر می‌کنیم همدیگر را مثل کف دست می‌شناسیم؛ اما در ذهن هرکدام از ما،
                تصویری متفاوت وجود دارد.
              </Typography>

              <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8 }}>
                و اینجاست که به <strong>آینه‌ای نیاز است</strong> تا این تصویرها دیده شوند و
                درک و شناخت دو طرف از همدیگر عمیق‌تر شود.
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        {/* مراحل */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(52, 61, 70, 0.08)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: '#343D46' }}>
              برای استفاده از این آینه دو گام ساده در پیش دارید:
            </Typography>

            <Stack spacing={3}>
              {steps.map((step, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, #FF6B9D 0%, #C9184A 100%)',
                      color: 'white',
                      flexShrink: 0,
                    }}
                  >
                    <Iconify icon={step.icon} width={24} />
                  </Box>
                  <Box sx={{ flex: 1, pt: 0.5 }}>
                    <Typography variant="h6" sx={{ mb: 0.5, fontWeight: 600, color: '#343D46' }}>
                      {step.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#6B7684' }}>
                      {step.description}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* گزارش نهایی */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            bgcolor: '#FFF3F5',
            border: '2px solid #FFB3C1',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: '#C9184A' }}>
              📊 در پایان چه چیزی دریافت می‌کنید؟
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: '#343D46' }}>
              گزارشی تحلیلی از سه جنبه کلیدی:
            </Typography>
            <Stack spacing={1.5}>
              {reportItems.map((item, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: '#FF6B9D',
                      flexShrink: 0,
                    }}
                  />
                  <Typography variant="body2" sx={{ color: '#343D46' }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* هشدار */}
        <Card
          sx={{
            mb: 5,
            borderRadius: 3,
            bgcolor: '#FFF9C4',
            border: '2px solid #FFD54F',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Iconify icon="solar:danger-bold" width={32} sx={{ color: '#F57C00', flexShrink: 0 }} />
              <Typography variant="body2" sx={{ color: '#E65100', lineHeight: 1.6, fontWeight: 500 }}>
                برای این سفر، به شجاعت و صداقت نیاز دارید.
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        {/* دکمه اصلی */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          endIcon={<Iconify icon="solar:arrow-left-bold" />}
          onClick={() => router.push(paths.feedback.quiz(QUESTION_TYPES.PARTNER))}
          sx={{
            py: 2,
            fontSize: 18,
            fontWeight: 600,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #FF6B9D 0%, #C9184A 100%)',
            boxShadow: '0 8px 24px rgba(255, 107, 157, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #C9184A 0%, #A01639 100%)',
              boxShadow: '0 12px 32px rgba(255, 107, 157, 0.5)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.3s',
          }}
        >
          شروع شناخت متقابل
        </Button>
      </Container>
    </Box>
  );
}
