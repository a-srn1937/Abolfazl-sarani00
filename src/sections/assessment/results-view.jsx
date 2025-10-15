'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { useRouter } from 'src/routes/hooks';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

import { ChartColumnMultiple } from '../chart-view';

// ----------------------------------------------------------------------

const MOCK_DATA = {
  self: {
    answers: [
      { question: 'میزان مسئولیت‌پذیری', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 3.5 },
      { question: 'ارتباط اجتماعی', myAnswer: 'راحت', myScore: 3, othersAverage: 3.2 },
      { question: 'خلاقیت', myAnswer: 'زیاد', myScore: 3, othersAverage: 2.8 },
      { question: 'صبر و تحمل', myAnswer: 'متوسط', myScore: 2, othersAverage: 2.5 },
      { question: 'گوش دادن', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 3.8 },
      { question: 'قاطعیت', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.0 },
      { question: 'ابراز احساسات', myAnswer: 'گاهی', myScore: 2, othersAverage: 2.2 },
      { question: 'کار تیمی', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 3.7 },
      { question: 'پایبندی به اهداف', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.3 },
      { question: 'اعتماد', myAnswer: 'متوسط', myScore: 2, othersAverage: 2.8 },
    ],
    overallScore: { my: 3.0, others: 3.1, similarity: 82 },
  },
  friends: {
    answers: [
      { question: 'میزان مسئولیت‌پذیری', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.8 },
      { question: 'ارتباط اجتماعی', myAnswer: 'خیلی راحت', myScore: 4, othersAverage: 3.5 },
      { question: 'خلاقیت', myAnswer: 'متوسط', myScore: 2, othersAverage: 3.0 },
      { question: 'صبر و تحمل', myAnswer: 'زیاد', myScore: 3, othersAverage: 2.8 },
      { question: 'گوش دادن', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.5 },
      { question: 'قاطعیت', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 3.2 },
      { question: 'ابراز احساسات', myAnswer: 'زیاد', myScore: 3, othersAverage: 2.9 },
      { question: 'کار تیمی', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.6 },
      { question: 'پایبندی به اهداف', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 3.4 },
      { question: 'اعتماد', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.1 },
    ],
    overallScore: { my: 3.2, others: 3.3, similarity: 88 },
  },
  partner: {
    answers: [
      { question: 'میزان مسئولیت‌پذیری', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 4.0 },
      { question: 'ارتباط اجتماعی', myAnswer: 'راحت', myScore: 3, othersAverage: 3.8 },
      { question: 'خلاقیت', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.5 },
      { question: 'صبر و تحمل', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.2 },
      { question: 'گوش دادن', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 4.0 },
      { question: 'قاطعیت', myAnswer: 'متوسط', myScore: 2, othersAverage: 2.8 },
      { question: 'ابراز احساسات', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.5 },
      { question: 'کار تیمی', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 3.9 },
      { question: 'پایبندی به اهداف', myAnswer: 'زیاد', myScore: 3, othersAverage: 3.7 },
      { question: 'اعتماد', myAnswer: 'خیلی زیاد', myScore: 4, othersAverage: 3.8 },
    ],
    overallScore: { my: 3.3, others: 3.6, similarity: 91 },
  },
};

// ----------------------------------------------------------------------

export function ResultsView({ type = 'friends' }) {
  const router = useRouter();
  const currentData = MOCK_DATA[type];

  const typeColors = {
    friends: { main: '#16a34a', dark: '#15803d', light: '#22c55e' },
    partner: { main: '#ec4899', dark: '#db2777', light: '#f472b6' },
    relationship: { main: '#9333ea', dark: '#7e22ce', light: '#a855f7' },
  };

  const currentColors = typeColors[type] || typeColors.friends;

  const chartData = {
    myScores: currentData.answers.map((item) => item.myScore),
    othersScores: currentData.answers.map((item) => item.othersAverage),
  };

  const categories = currentData.answers.map((item) => item.question);

  const renderHeader = () => (
    <Box sx={{ mb: 5 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ mb: 1 }}>
            نتایج تفصیلی
          </Typography>
          <Typography variant="body2" color="text.secondary">
            مقایسه نظر خودت با نظر دیگران
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Iconify icon="solar:document-text-bold" />}
          onClick={() => router.push('/dashboard/advanced-report')}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              opacity: 0.9,
            },
          }}
        >
          کارنامه پیشرفته
        </Button>
      </Stack>
    </Box>
  );

  const renderOverallScore = () => (
    <Card
      sx={{
        mb: 3,
        background: `linear-gradient(135deg, ${currentColors.main} 0%, ${currentColors.dark} 100%)`,
        color: 'white',
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h2" sx={{ mb: 1 }}>
              {currentData.overallScore.similarity}٪
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              میزان شباهت
            </Typography>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,0.3)' }} />

          <Box sx={{ flex: 1 }}>
            <Stack direction="row" spacing={4} justifyContent="center">
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ mb: 0.5 }}>
                  {currentData.overallScore.my}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  نظر من
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ mb: 0.5 }}>
                  {currentData.overallScore.others}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  نظر دیگران
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );

  const renderChart = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 3 }}>
          مقایسه پاسخ ها
        </Typography>
        <ChartColumnMultiple
          data={chartData}
          categories={categories}
          height={500}
          colors={[currentColors.main, currentColors.light]}
        />
      </CardContent>
    </Card>
  );

  // const renderDetailedList = () => (
  //   <Card sx={{ mt: 3 }}>
  //     <CardContent>
  //       <Typography variant="h6" sx={{ mb: 3 }}>
  //         جزئیات سوالات
  //       </Typography>
  //       <Stack spacing={2}>
  //         {currentData.answers.map((item, index) => (
  //           <Box
  //             key={index}
  //             sx={{
  //               p: 2,
  //               borderRadius: 1,
  //               border: '1px solid',
  //               borderColor: 'divider',
  //               bgcolor: 'background.neutral',
  //             }}
  //           >
  //             <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
  //               {index + 1}. {item.question}
  //             </Typography>
  //             <Stack direction="row" spacing={3}>
  //               <Box>
  //                 <Typography variant="caption" color="text.secondary">
  //                   نظر من:
  //                 </Typography>
  //                 <Typography variant="h6" color="primary.main">
  //                   {item.myScore}
  //                 </Typography>
  //               </Box>
  //               <Box>
  //                 <Typography variant="caption" color="text.secondary">
  //                   نظر دیگران:
  //                 </Typography>
  //                 <Typography variant="h6" color="secondary.main">
  //                   {item.othersAverage}
  //                 </Typography>
  //               </Box>
  //             </Stack>
  //           </Box>
  //         ))}
  //       </Stack>
  //     </CardContent>
  //   </Card>
  // );

  return (
    <DashboardContent maxWidth="lg">
      {renderHeader()}
      {renderOverallScore()}
      {renderChart()}
      {/* {renderDetailedList()} */}
    </DashboardContent>
  );
}
