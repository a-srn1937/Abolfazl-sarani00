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

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function PartnerAnalysisInviteView({ inviterName = 'محمد', partnerName = 'مریم' }) {
  const router = useRouter();

  const reportFeatures = [
    {
      icon: 'solar:shield-star-bold',
      text: 'ستون‌های اصلی و نقاط قوت رابطه‌تان کجاست',
      color: '#4CAF50',
    },
    {
      icon: 'solar:star-shine-bold',
      text: 'بزرگترین فرصت‌های شما برای رشد و عمیق‌تر شدن کدامند',
      color: '#FF9800',
    },
    {
      icon: 'solar:map-point-wave-bold',
      text: 'نقشه راه عملی برای قوی‌تر کردن پیوندتان',
      color: '#AB47BC',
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

          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: '#343D46',
                mb: 1,
              }}
            >
              {inviterName} شما را دعوت کرده
            </Typography>
            <Typography variant="h6" sx={{ color: '#6B7684', fontWeight: 400 }}>
              به تحلیل و ترسیم نقشه راه رابطه‌تان 🗺️
            </Typography>
          </Box>
        </Stack>

        {/* پیام خوش‌آمدگویی */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(52, 61, 70, 0.08)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: '#343D46' }}>
              سلام {partnerName} عزیز 💜
            </Typography>

            <Stack spacing={3}>
              <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8 }}>
                این بخش از <strong>MyAina</strong>، یک فضای مشترک برای شما دو نفر است تا یک
                تحلیل عمیق از رابطه‌تان داشته باشید.
              </Typography>

              <Box
                sx={{
                  p: 3,
                  borderRadius: 2,
                  bgcolor: '#F3E5F5',
                  borderLeft: '4px solid #AB47BC',
                }}
              >
                <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8, fontWeight: 500 }}>
                  هر رابطه‌ای مانند یک موجود زنده، برای رشد کردن نیاز به مراقبت و آگاهی دارد.
                </Typography>
              </Box>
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
                در پایان این مسیر چه چیزی به دست می‌آورید؟
              </Typography>
            </Stack>

            <Typography variant="body2" sx={{ mb: 3, color: '#6B7684' }}>
              شما دو نفر یک گزارش تحلیلی مشترک دریافت خواهید کرد که نشان می‌دهد:
            </Typography>

            <Stack spacing={2.5}>
              {reportFeatures.map((feature, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: `${feature.color}20`,
                      flexShrink: 0,
                    }}
                  >
                    <Iconify icon={feature.icon} width={24} sx={{ color: feature.color }} />
                  </Box>
                  <Typography variant="body1" sx={{ color: '#343D46', pt: 1, lineHeight: 1.7 }}>
                    {feature.text}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Box
              sx={{
                mt: 4,
                p: 3,
                borderRadius: 2,
                bgcolor: '#FFF3E0',
                border: '1px solid #FFB74D',
              }}
            >
              <Typography variant="body2" sx={{ color: '#E65100', lineHeight: 1.7 }}>
                و یک <strong>نقشه راه عملی</strong> برای ساختن آینده‌ای بهتر و شادتر برای
                رابطه‌ی شما ارائه می‌دهد.
              </Typography>
            </Box>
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
                width={36}
                sx={{ color: '#388E3C', flexShrink: 0 }}
              />
              <Box>
                <Typography variant="subtitle1" sx={{ mb: 1.5, fontWeight: 600, color: '#2E7D32' }}>
                  💡 هدف این تحلیل چیست؟
                </Typography>
                <Typography variant="body2" sx={{ color: '#388E3C', lineHeight: 1.7 }}>
                  هدف این تحلیل، پیدا کردن «مقصر» نیست، بلکه پیدا کردن یک «مسیر مشترک» برای
                  ساختن آینده‌ای بهتر و شادتر برای رابطه‌ی شماست.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* مثال کاربردی */}
        <Card
          sx={{
            mb: 5,
            borderRadius: 3,
            bgcolor: '#E3F2FD',
            border: '2px solid #64B5F6',
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: '#2196F3',
                  flexShrink: 0,
                }}
              >
                <Iconify icon="solar:book-bookmark-bold" width={20} sx={{ color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600, color: '#1565C0' }}>
                  مثال: چه چیزی یاد می‌گیرید؟
                </Typography>
                <Typography variant="body2" sx={{ color: '#0D47A1', lineHeight: 1.6 }}>
                  ممکن است بفهمید که ارتباط شما عالی است، اما در برنامه‌ریزی مالی نیاز به
                  هماهنگی بیشتری دارید. یا اینکه می‌بینید اعتماد شما قوی است، اما در ابراز
                  احساسات می‌توانید صریح‌تر باشید.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* دکمه اصلی */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          endIcon={<Iconify icon="solar:arrow-left-bold" />}
          onClick={() => router.push(paths.feedback.root)}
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
          باشه، شروع کنیم
        </Button>

        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            color: '#9E9E9E',
            mt: 2,
            lineHeight: 1.6,
          }}
        >
          این سفر نیاز به صداقت، آرامش و همراهی هر دوی شماست 💜
        </Typography>
      </Container>
    </Box>
  );
}
