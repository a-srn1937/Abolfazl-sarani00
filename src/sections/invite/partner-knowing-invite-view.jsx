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

export function PartnerKnowingInviteView({ inviterName = 'سارا' }) {
  const router = useRouter();

  const reportFeatures = [
    {
      icon: 'solar:eye-bold',
      text: 'شما چقدر عمیق همدیگر را می‌شناسید',
      color: '#FF6B9D',
    },
    {
      icon: 'solar:atom-bold',
      text: 'میزان شباهت شما در ارزش‌های بنیادین چقدر است',
      color: '#AB47BC',
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #FFF0F5 0%, #FFE4EC 100%)',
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
              به آینه دوطرفه‌تان 💕
            </Typography>
          </Box>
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
                پلتفرم <strong>MyAina (آینه من)</strong> یک فضای امن و خصوصی برای شما دو نفر
                است تا درک متقابلتان از یکدیگر را عمیق‌تر کنید.
              </Typography>

              <Box
                sx={{
                  p: 3,
                  borderRadius: 2,
                  bgcolor: '#FFF3F5',
                  borderLeft: '4px solid #FF6B9D',
                }}
              >
                <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8, fontWeight: 500 }}>
                  این یک آزمون نیست، بلکه یک فرصت برای دیدن رابطه‌تان از یک زاویه جدید و
                  هیجان‌انگیز است.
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
                  bgcolor: '#FF6B9D',
                }}
              >
                <Iconify icon="solar:document-text-bold" width={24} sx={{ color: 'white' }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#343D46' }}>
                در پایان این مسیر چه چیزی به دست می‌آورید؟
              </Typography>
            </Stack>

            <Typography variant="body2" sx={{ mb: 3, color: '#6B7684' }}>
              هردوی شما یک گزارش تحلیلی و شخصی‌سازی شده دریافت خواهید کرد. این گزارش به طور
              مشخص به شما نشان می‌دهد:
            </Typography>

            <Stack spacing={2}>
              {reportFeatures.map((feature, index) => (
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
                  💡 هدف این مسیر چیست؟
                </Typography>
                <Typography variant="body2" sx={{ color: '#388E3C', lineHeight: 1.6 }}>
                  هدف از این فرآیند، امتیازدهی یا پیدا کردن «برنده» و «بازنده» نیست، بلکه رسیدن
                  به یک شناخت دوطرفه، افزایش همدلی و عمیق‌تر کردن پیوند شماست.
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
          باشه، شروع می‌کنم (پاسخ به دعوت {inviterName})
        </Button>
      </Container>
    </Box>
  );
}
