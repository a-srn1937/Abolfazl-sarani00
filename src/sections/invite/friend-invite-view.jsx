'use client';

import { useState } from 'react';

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

export function FriendInviteView({ inviterName = 'علی' }) {
  const router = useRouter();
  const [isReady, setIsReady] = useState(false);

  const handleStart = () => {
    // Navigate to quiz with friend context
    router.push(paths.feedback.quiz(QUESTION_TYPES.FRIENDS));
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #E8F4F8 0%, #D1E7F0 100%)',
        py: 8,
      }}
    >
      <Container maxWidth="md">
        {/* Header با تصویر دعوت‌کننده */}
        <Stack alignItems="center" spacing={3} sx={{ mb: 6 }}>
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #4FC3F7 0%, #0288D1 100%)',
              boxShadow: '0 8px 24px rgba(79, 195, 247, 0.3)',
            }}
          >
            <Iconify icon="solar:letter-opened-bold" width={50} sx={{ color: 'white' }} />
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
              {inviterName} از تو دعوت کرده
            </Typography>
            <Typography variant="h6" sx={{ color: '#6B7684', fontWeight: 400 }}>
              تا آینه‌ی او باشی 🪞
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
              سلام دوست عزیز 👋
            </Typography>

            <Stack spacing={2.5}>
              <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8 }}>
                دوستت، <strong>{inviterName}</strong>, در حال یک سفر خودشناسی با پلتفرم MyAina
                است. او به تو اعتماد کرده و از تو به عنوان یکی از نزدیک‌ترین و
                قابل‌اعتمادترین دوستانش خواسته تا به او کمک کنی.
              </Typography>

              <Box
                sx={{
                  p: 3,
                  borderRadius: 2,
                  bgcolor: '#E3F2FD',
                  borderLeft: '4px solid #2196F3',
                }}
              >
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600, color: '#1565C0' }}>
                  🎁 تو چه کمکی می‌کنی؟
                </Typography>
                <Typography variant="body2" sx={{ color: '#0D47A1', lineHeight: 1.7 }}>
                  پاسخ‌های صادقانه تو به چند سوال، به او کمک می‌کند تا تصویری واقعی از خودش را
                  در آینه دوستانش ببیند و نقاط قوت و نقاط کور پنهانش را بهتر بشناسد. این یک
                  هدیه بسیار ارزشمند از طرف تو به اوست.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                  borderRadius: 2,
                  bgcolor: '#FFF3E0',
                }}
              >
                <Iconify icon="solar:clock-circle-bold" width={32} sx={{ color: '#F57C00' }} />
                <Typography variant="body2" sx={{ color: '#E65100' }}>
                  این فرآیند فقط <strong>چند دقیقه</strong> از وقت تو را خواهد گرفت.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* قول محرمانگی */}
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
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: '#66BB6A',
                  flexShrink: 0,
                }}
              >
                <Iconify icon="solar:shield-check-bold" width={24} sx={{ color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600, color: '#2E7D32' }}>
                  قول ۱۰۰٪ محرمانگی ما به تو ✅
                </Typography>
                <Typography variant="body2" sx={{ color: '#388E3C', lineHeight: 1.7, mb: 2 }}>
                  <strong>{inviterName}</strong> هرگز پاسخ‌های انفرادی تو را نخواهد دید.
                </Typography>
                <Typography variant="body2" sx={{ color: '#388E3C', lineHeight: 1.7 }}>
                  پاسخ تو با پاسخ‌های دیگر دوستانش ترکیب شده و فقط یک تحلیل کلی و میانگین به او
                  نمایش داده می‌شود.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* چک‌باکس آمادگی */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            cursor: 'pointer',
            border: isReady ? '2px solid #4FC3F7' : '2px solid #E0E0E0',
            bgcolor: isReady ? '#E3F2FD' : 'white',
            transition: 'all 0.3s',
          }}
          onClick={() => setIsReady(!isReady)}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: isReady ? '2px solid #4FC3F7' : '2px solid #BDBDBD',
                  bgcolor: isReady ? '#4FC3F7' : 'white',
                  transition: 'all 0.3s',
                }}
              >
                {isReady && <Iconify icon="solar:check-circle-bold" width={24} sx={{ color: 'white' }} />}
              </Box>
              <Typography
                variant="body1"
                sx={{
                  color: isReady ? '#0277BD' : '#6B7684',
                  fontWeight: 500,
                }}
              >
                می‌خوام با صداقت و دقت پاسخ بدم
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        {/* دکمه اصلی */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          disabled={!isReady}
          endIcon={<Iconify icon="solar:arrow-left-bold" />}
          onClick={handleStart}
          sx={{
            py: 2,
            fontSize: 18,
            fontWeight: 600,
            borderRadius: 2,
            background: isReady
              ? 'linear-gradient(135deg, #4FC3F7 0%, #0288D1 100%)'
              : '#E0E0E0',
            boxShadow: isReady ? '0 8px 24px rgba(79, 195, 247, 0.4)' : 'none',
            '&:hover': {
              background: isReady
                ? 'linear-gradient(135deg, #0288D1 0%, #01579B 100%)'
                : '#E0E0E0',
              boxShadow: isReady ? '0 12px 32px rgba(79, 195, 247, 0.5)' : 'none',
              transform: isReady ? 'translateY(-2px)' : 'none',
            },
            transition: 'all 0.3s',
          }}
        >
          شروع پاسخ‌گویی
        </Button>

        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            color: '#9E9E9E',
            mt: 2,
          }}
        >
          پس با خیال راحت و صادقانه پاسخ بده 💚
        </Typography>
      </Container>
    </Box>
  );
}
