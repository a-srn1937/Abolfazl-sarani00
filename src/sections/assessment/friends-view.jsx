'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import InputAdornment from '@mui/material/InputAdornment';

import { useRouter } from 'src/routes/hooks';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const MOCK_PARTICIPANTS = [
  {
    id: '1',
    name: 'احمد محمدی',
    date: '۲ ساعت پیش',
    answeredQuestions: 10,
  },
  {
    id: '2',
    name: 'مریم احمدی',
    date: '۵ ساعت پیش',
    answeredQuestions: 10,
  },
  {
    id: '3',
    name: 'رضا کریمی',
    date: '۱ روز پیش',
    answeredQuestions: 10,
  },
  {
    id: '4',
    name: 'فاطمه رضایی',
    date: '۲ روز پیش',
    answeredQuestions: 10,
  },
  {
    id: '5',
    name: 'علی حسینی',
    date: '۳ روز پیش',
    answeredQuestions: 10,
  },
  {
    id: '6',
    name: 'زهرا موسوی',
    date: '۴ روز پیش',
    answeredQuestions: 10,
  },
  {
    id: '7',
    name: 'حسین کاظمی',
    date: '۵ روز پیش',
    answeredQuestions: 10,
  },
  {
    id: '8',
    name: 'سارا احمدی',
    date: '۱ هفته پیش',
    answeredQuestions: 10,
  },
];

// ----------------------------------------------------------------------

export function FriendsView() {
  const router = useRouter();
  const [participants] = useState(MOCK_PARTICIPANTS);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredParticipants = participants.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderHeader = () => (
    <Box sx={{ mb: 5 }}>
      <Button
        variant="text"
        startIcon={<Iconify icon="solar:arrow-right-bold" />}
        onClick={() => router.back()}
        sx={{ mb: 2 }}
      >
        بازگشت
      </Button>
      <Typography variant="h4" sx={{ mb: 1 }}>
        دوستان و شرکت‌کننده‌ها
      </Typography>
      <Typography variant="body2" color="text.secondary">
        لیست کسانی که درباره شما نظر دادن ({participants.length} نفر)
      </Typography>
    </Box>
  );

  const renderSearch = () => (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <TextField
          fullWidth
          placeholder="جستجوی شرکت‌کننده..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="solar:magnifer-bold" />
              </InputAdornment>
            ),
          }}
        />
      </CardContent>
    </Card>
  );

  const renderParticipants = () => (
    <Stack spacing={2}>
      {filteredParticipants.map((participant) => (
        <Card key={participant.id}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Avatar sx={{ width: 56, height: 56 }}>{participant.name[0]}</Avatar>

              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" fontWeight={600}>
                  {participant.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {participant.date} • {participant.answeredQuestions} سوال پاسخ داده
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );

  const renderEmpty = () => {
    if (filteredParticipants.length > 0) return null;

    return (
      <Card>
        <CardContent sx={{ py: 8, textAlign: 'center' }}>
          <Iconify
            icon="solar:users-group-rounded-bold"
            width={64}
            sx={{ color: 'text.disabled', mb: 2 }}
          />
          <Typography variant="h6" sx={{ mb: 1 }}>
            {searchQuery ? 'نتیجه‌ای پیدا نشد' : 'هنوز کسی شرکت نکرده'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {searchQuery
              ? 'لطفاً کلمه دیگری را امتحان کنید'
              : 'لینک رو با دوستات به اشتراک بذار تا اونا هم شرکت کنن'}
          </Typography>
        </CardContent>
      </Card>
    );
  };

  return (
    <DashboardContent maxWidth="lg">
      {renderHeader()}
      {renderSearch()}
      {renderParticipants()}
      {renderEmpty()}
    </DashboardContent>
  );
}
