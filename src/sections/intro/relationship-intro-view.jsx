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

export function RelationshipIntroView() {
  const router = useRouter();

  const features = [
    {
      icon: 'solar:check-circle-bold',
      text: 'ستون‌های اصلی و نقاط قوت رابطه‌تان کجاست',
      color: '#4CAF50',
    },
    {
      icon: 'solar:star-bold',
      text: 'بزرگترین فرصت‌های شما برای رشد و عمیق‌تر شدن کدامند',
      color: '#FF9800',
    },
    {
      icon: 'solar:map-arrow-right-bold',
      text: 'نقشه راه عملی برای قوی‌تر کردن پیوندتان',
      color: '#2196F3',
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #F3E5F5 0%, #E1BEE7 100%)',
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
              background: 'linear-gradient(135deg, #AB47BC 0%, #7B1FA2 100%)',
              boxShadow: '0 8px 24px rgba(171, 71, 188, 0.3)',
            }}
          >
            <Iconify icon="solar:heart-angle-bold" width={50} sx={{ color: 'white' }} />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: '#343D46',
              textAlign: 'center',
            }}
          >
            آینه‌ای برای رابطه‌ی شما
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
                هر رابطه، مثل یک موجود زنده است: نفس می‌کشد، رشد می‌کند، و گاهی هم نیاز به
                مراقبت دارد.
              </Typography>

              <Box
                sx={{
                  p: 3,
                  borderRadius: 2,
                  bgcolor: '#F3E5F5',
                  borderLeft: '4px solid #AB47BC',
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ color: '#343D46', lineHeight: 1.8, fontWeight: 500 }}
                >
                  این مسیر، یک چکاپ عمیق برای رابطه‌ی شماست؛ فرصتی تا هم ستون‌های محکم
                  پیوندتان را ببینید، و هم ترک‌های پنهانی را که شاید از نظرها دور مانده.
                </Typography>
              </Box>

              <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8 }}>
                در این تجربه، <strong>تو و پارتنرت هر دو</strong> به پرسش‌هایی در مورد دنیای
                مشترکتان پاسخ می‌دهید.
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        {/* گزارش نهایی */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(52, 61, 70, 0.08)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: '#AB47BC',
                }}
              >
                <Iconify icon="solar:document-text-bold" width={24} sx={{ color: 'white' }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#343D46' }}>
                در پایان چه چیزی دریافت می‌کنید؟
              </Typography>
            </Stack>

            <Typography variant="body2" sx={{ mb: 3, color: '#6B7684' }}>
              گزارشی تحلیلی که نشان می‌دهد:
            </Typography>

            <Stack spacing={2}>
              {features.map((feature, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: `${feature.color}20`,
                      flexShrink: 0,
                    }}
                  >
                    <Iconify icon={feature.icon} width={20} sx={{ color: feature.color }} />
                  </Box>
                  <Typography variant="body2" sx={{ color: '#343D46', pt: 0.5, lineHeight: 1.7 }}>
                    {feature.text}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* توجه مهم */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            bgcolor: '#E8F5E9',
            border: '2px solid #81C784',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Iconify
                icon="solar:lightbulb-bolt-bold"
                width={32}
                sx={{ color: '#388E3C', flexShrink: 0 }}
              />
              <Box>
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600, color: '#2E7D32' }}>
                  💡 نکته مهم
                </Typography>
                <Typography variant="body2" sx={{ color: '#388E3C', lineHeight: 1.6 }}>
                  هدف این تحلیل، پیدا کردن «مقصر» نیست، بلکه پیدا کردن یک «مسیر مشترک» برای
                  ساختن آینده‌ای بهتر و شادتر برای رابطه‌ی شماست.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* پیش‌نیازها */}
        <Card
          sx={{
            mb: 5,
            borderRadius: 3,
            bgcolor: '#FFF3E0',
            border: '2px solid #FFB74D',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600, color: '#E65100' }}>
              ⚠️ این سفر نیاز دارد به:
            </Typography>
            <Stack spacing={1}>
              {['صداقت', 'آرامش', 'همراهی هر دوی شما'].map((item, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      bgcolor: '#F57C00',
                    }}
                  />
                  <Typography variant="body2" sx={{ color: '#E65100', fontWeight: 500 }}>
                    {item}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* دکمه اصلی */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          endIcon={<Iconify icon="solar:arrow-left-bold" />}
          onClick={() => router.push(paths.feedback.quiz(QUESTION_TYPES.RELATIONSHIP))}
          sx={{
            py: 2,
            fontSize: 18,
            fontWeight: 600,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #AB47BC 0%, #7B1FA2 100%)',
            boxShadow: '0 8px 24px rgba(171, 71, 188, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #7B1FA2 0%, #6A1B9A 100%)',
              boxShadow: '0 12px 32px rgba(171, 71, 188, 0.5)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.3s',
          }}
        >
          شروع تحلیل رابطه
        </Button>
      </Container>
    </Box>
  );
}
