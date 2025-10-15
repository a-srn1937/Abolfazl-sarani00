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

export function FriendsIntroView() {
  const router = useRouter();

  const steps = [
    {
      number: '۱',
      title: 'پاسخ به سوالات',
      description: 'ابتدا به چند پرسش درباره‌ی خودت پاسخ میدهی',
      icon: 'solar:pen-bold',
    },
    {
      number: '۲',
      title: 'دعوت دوستان',
      description: 'لینکی برای حداقل ۳ نفر از دوستان نزدیکت میفرستی',
      icon: 'solar:share-bold',
    },
    {
      number: '۳',
      title: 'دریافت گزارش',
      description: 'تفاوت دیدگاه خودت و دیگران را می‌بینی',
      icon: 'solar:chart-2-bold',
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #F8F9FA 0%, #E8EAED 100%)',
        py: 8,
      }}
    >
      <Container maxWidth="md">
        {/* Header با آیکون */}
        <Stack alignItems="center" spacing={3} sx={{ mb: 6 }}>
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #B2BEB5 0%, #8A9A8E 100%)',
              boxShadow: '0 8px 24px rgba(178, 190, 181, 0.3)',
            }}
          >
            <Iconify icon="solar:users-group-rounded-bold" width={50} sx={{ color: 'white' }} />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: '#343D46',
              textAlign: 'center',
            }}
          >
            تصویر تو در آینه‌ی دوستان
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
                گاهی فکر می‌کنیم خودمان را کاملاً می‌شناسیم؛ اما تصویری که در ذهن داریم، فقط
                بخشی از ماست!
              </Typography>

              <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8 }}>
                <strong>دوستان نزدیک، آینه‌هایی هستند</strong> که ما را از زاویه‌ای دیگر
                می‌بینند: گاهی شفاف‌تر، گاهی متفاوت‌تر!
              </Typography>

              <Typography variant="body1" sx={{ color: '#343D46', lineHeight: 1.8 }}>
                در این مسیر، قرار است با دیدن تصویرت از نگاه آن‌ها، بخش دیگری از خودت را
                کشف کنی!
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        {/* مراحل کار */}
        <Card
          sx={{
            mb: 4,
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(52, 61, 70, 0.08)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 5 } }}>
            <Typography variant="h5" sx={{ mb: 4, fontWeight: 600, color: '#343D46' }}>
              این تجربه سه گام ساده دارد:
            </Typography>

            <Stack spacing={3}>
              {steps.map((step) => (
                <Box key={step.number} sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: '#B2BEB5',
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

            <Box
              sx={{
                mt: 4,
                p: 2.5,
                borderRadius: 2,
                bgcolor: '#F0F4F8',
                border: '1px solid #D3D3D3',
              }}
            >
              <Typography variant="body2" sx={{ color: '#343D46', lineHeight: 1.7 }}>
                و در پایان، گزارشی تحلیلی از تفاوت‌ها میان تصویری که تو از خودت داری و آنچه
                دیگران از تو می‌بینند، دریافت می‌کنی.
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* باکس محرمانگی */}
        <Card
          sx={{
            mb: 5,
            borderRadius: 3,
            bgcolor: '#E8F5E9',
            border: '2px solid #81C784',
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
                  bgcolor: '#66BB6A',
                  flexShrink: 0,
                }}
              >
                <Iconify icon="solar:shield-check-bold" width={22} sx={{ color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600, color: '#2E7D32' }}>
                  ✅ محرمانگی کامل
                </Typography>
                <Typography variant="body2" sx={{ color: '#388E3C', lineHeight: 1.6 }}>
                  پاسخ‌های دوستانت کاملاً محرمانه می‌مانند و تو فقط میانگین دیدگاه آن‌ها را
                  خواهی دید. پس با خیال راحت، آن‌هایی را انتخاب کن که تو را بهتر می‌شناسند.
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
          onClick={() => router.push(paths.feedback.quiz(QUESTION_TYPES.FRIENDS))}
          sx={{
            py: 2,
            fontSize: 18,
            fontWeight: 600,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #B2BEB5 0%, #8A9A8E 100%)',
            boxShadow: '0 8px 24px rgba(178, 190, 181, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #8A9A8E 0%, #6E7F73 100%)',
              boxShadow: '0 12px 32px rgba(178, 190, 181, 0.5)',
              transform: 'translateY(-2px)',
            },
            transition: 'all 0.3s',
          }}
        >
          شروع مسیر
        </Button>
      </Container>
    </Box>
  );
}
