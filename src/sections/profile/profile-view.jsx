'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

import { useMockedUser } from 'src/auth/hooks';

import { ChartColumnMultiple } from '../chart-view';

// ----------------------------------------------------------------------

const MOCK_REPORT = {
  completedAt: '۲ روز پیش',
  type: 'شناخت خودم',
  questions: [
    { q: 'میزان مسئولیت‌پذیری', answer: 'خیلی زیاد', score: 4 },
    { q: 'ارتباط اجتماعی', answer: 'راحت', score: 3 },
    { q: 'خلاقیت', answer: 'زیاد', score: 3 },
    { q: 'صبر و تحمل', answer: 'متوسط', score: 2 },
    { q: 'گوش دادن', answer: 'خیلی زیاد', score: 4 },
    { q: 'قاطعیت', answer: 'زیاد', score: 3 },
    { q: 'ابراز احساسات', answer: 'گاهی', score: 2 },
    { q: 'کار تیمی', answer: 'خیلی زیاد', score: 4 },
    { q: 'پایبندی به اهداف', answer: 'زیاد', score: 3 },
    { q: 'اعتماد', answer: 'متوسط', score: 2 },
  ],
  totalParticipants: 8,
};

// ----------------------------------------------------------------------

export function ProfileView() {
  const { user } = useMockedUser();
  const [report] = useState(MOCK_REPORT);

  const renderAvatarSection = () => (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box sx={{ textAlign: 'center' }}>
          <Avatar
            src={user?.photoURL}
            alt={user?.displayName}
            sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
          >
            {user?.displayName?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="h5" sx={{ mb: 0.5 }}>
            {user?.displayName || 'کاربر'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.email || '09123456789'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );

  const renderReport = () => {
    const chartData = {
      myScores: report.questions.map((item) => item.score),
    };
    const categories = report.questions.map((item, index) => `${index + 1}. ${item.q}`);

    return (
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6">کارنامه من</Typography>
            <Button
              variant="contained"
              startIcon={<Iconify icon="solar:document-text-bold" />}
              onClick={() => console.log('Download advanced report')}
            >
              دریافت کارنامه پیشرفته
            </Button>
          </Box>

          <Box
            sx={{
              p: 2,
              mb: 3,
              borderRadius: 1,
              bgcolor: 'info.lighter',
            }}
          >
            <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
              {report.type}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              تکمیل شده {report.completedAt} • {report.totalParticipants} نفر شرکت کرده‌اند
            </Typography>
          </Box>

          <Box sx={{ mb: 3 }}>
            <ChartColumnMultiple data={chartData} categories={categories} showOthers={false} height={400} />
          </Box>

          <Grid container spacing={2}>
            {report.questions.map((item, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 1,
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    {index + 1}. {item.q}
                  </Typography>
                  <Typography variant="body2" fontWeight={600} sx={{ mt: 0.5 }}>
                    {item.answer}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    );
  };

  return (
    <DashboardContent maxWidth="lg">
      <Box sx={{ mb: 5 }}>
        {/* <Button
          variant="text"
          startIcon={<Iconify icon="solar:arrow-right-bold" />}
          onClick={() => router.back()}
          sx={{ mb: 2 }}
        >
          بازگشت
        </Button> */}
        <Typography variant="h4">پروفایل من</Typography>
      </Box>

      {renderAvatarSection()}
      {renderReport()}
    </DashboardContent>
  );
}
