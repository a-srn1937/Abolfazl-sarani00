'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { QUESTION_TYPES } from 'src/config/questions';
import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const MOCK_DATA = {
  hasCompletedAssessments: true, 
  stats: {
    selfScore: 4.2,
    othersScore: 3.8,
    similarity: 76,
  },
};

const ASSESSMENT_TYPES = [
  {
    type: QUESTION_TYPES.SELF,
    title: 'شناخت خودم',
    description: 'خودت رو بهتر بشناس و ببین دیگران چطور می‌بینن',
    icon: 'solar:user-check-bold',
    color: 'primary',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    type: QUESTION_TYPES.FRIENDS,
    title: 'شناخت دوستان',
    description: 'دوستات رو بهتر بشناس و ببین چقدر می‌شناسیشون',
    icon: 'solar:users-group-rounded-bold',
    color: 'success',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    type: QUESTION_TYPES.PARTNER,
    title: 'شناخت پارتنر',
    description: 'پارتنرت رو بهتر بشناس و رابطتون رو قوی‌تر کن',
    icon: 'solar:heart-bold',
    color: 'error',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },
];

// ----------------------------------------------------------------------

export function DashboardView() {
  const router = useRouter();
  const [data] = useState(MOCK_DATA);

  const handleSelectType = (type) => {
    router.push(paths.feedback.quiz(type));
  };

  const renderWelcome = () => (
    <Box sx={{ textAlign: 'center', mb: 5 }}>
      <Typography variant="h3" sx={{ mb: 2 }}>
        شروع کن! 🚀
      </Typography>
      <Typography variant="body1" color="text.secondary">
        یکی از مسیرهای زیر رو انتخاب کن و سفر خودشناسی رو شروع کن
      </Typography>
    </Box>
  );

  const renderAssessmentCards = () => (
    <Stack spacing={3} sx={{ mb: 5 }}>
      {ASSESSMENT_TYPES.map((item) => (
        <Card
          key={item.type}
          sx={{
            cursor: 'pointer',
            transition: 'all 0.3s',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: (theme) => theme.customShadows.z20,
            },
          }}
          onClick={() => handleSelectType(item.type)}
        >
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: item.gradient,
                  color: 'white',
                  flexShrink: 0,
                }}
              >
                <Iconify icon={item.icon} width={40} />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography variant="h5" sx={{ mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </Box>

              <Button
                variant="contained"
                size="large"
                color={item.color}
                endIcon={<Iconify icon="solar:arrow-left-bold" />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectType(item.type);
                }}
              >
                شروع
              </Button>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );

  const renderInfoBox = () => (
    <Box
      sx={{
        mb: 5,
        p: 3,
        borderRadius: 2,
        bgcolor: 'info.lighter',
        textAlign: 'center',
      }}
    >
      <Iconify
        icon="solar:info-circle-bold"
        width={32}
        sx={{ color: 'info.main', mb: 1 }}
      />
      <Typography variant="subtitle1" sx={{ mb: 1 }}>
        چطور کار می‌کنه؟
      </Typography>
      <Typography variant="body2" color="text.secondary">
        به 10 سوال پاسخ می‌دی، بعدش یه لینک بهت میدیم که به دوستات بفرستی تا اونا هم
        درباره تو پاسخ بدن. در آخر می‌بینی نظر خودت با نظر دیگران چقدر فرق داره!
      </Typography>
    </Box>
  );

  const renderStats = () => {
    if (!data.hasCompletedAssessments) return null;

    return (
      <>
        <Divider sx={{ my: 5 }} />
        <Box>
          <Typography variant="h5" sx={{ mb: 3 }}>
            آمار
          </Typography>
        </Box>
        <Stack spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'primary.lighter',
                      color: 'primary.main',
                    }}
                  >
                    <Iconify icon="solar:user-bold" width={28} />
                  </Box>
                  <Box>
                    <Typography variant="h3">{data.stats.selfScore}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      نظر خودم
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'info.lighter',
                      color: 'info.main',
                    }}
                  >
                    <Iconify icon="solar:users-group-rounded-bold" width={28} />
                  </Box>
                  <Box>
                    <Typography variant="h3">{data.stats.othersScore}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      نظر دیگران
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'success.lighter',
                      color: 'success.main',
                    }}
                  >
                    <Iconify icon="solar:chart-bold" width={28} />
                  </Box>
                  <Box>
                    <Typography variant="h3">{data.stats.similarity}٪</Typography>
                    <Typography variant="body2" color="text.secondary">
                      میزان شباهت
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mb: 5 }}>
          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<Iconify icon="solar:chart-square-bold" />}
            onClick={() => router.push(paths.feedback.results)}
          >
            مشاهده نتایج تفصیلی
          </Button>
          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<Iconify icon="solar:users-group-rounded-bold" />}
            onClick={() => router.push(paths.feedback.friends)}
          >
            مشاهده دوستان
          </Button>
        </Stack>
      </>
    );
  };

  return (
    <DashboardContent maxWidth="lg">
      <Box sx={{ mb: 5 }}>
        <Typography variant="h4" sx={{ mb: 1 }}>
          داشبورد
        </Typography>
        <Typography variant="body2" color="text.secondary">
          نمای کلی از نتایج و فعالیت‌ها
        </Typography>
      </Box>

      {renderWelcome()}
      {renderAssessmentCards()}
      {renderInfoBox()}
      {renderStats()}
    </DashboardContent>
  );
}
