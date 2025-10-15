'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CardContent from '@mui/material/CardContent';

import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function LandingView() {
  const router = useRouter();

  // Mock data - در واقعیت از API می‌آید
  const [completedAssessments] = useState({
    friends: {
      completed: true,
      shareLink: 'https://myaina.com/respond/abc123',
      hasResults: true,
    },
    partner: {
      completed: false,
      shareLink: null,
      hasResults: false,
    },
    relationship: {
      completed: false,
      shareLink: null,
      hasResults: false,
    },
  });

  const mirrors = [
    {
      id: 'friends',
      title: 'آینه دوستانم',
      subtitle: 'تصویر تو در آینه‌ی دوستان',
      description: 'دوستانم چه تصویری از من در ذهن دارند؟',
      icon: 'solar:users-group-rounded-bold',
      gradient: 'linear-gradient(135deg, #B2BEB5 0%, #8A9A8E 100%)',
      bgColor: '#F8F9FA',
      path: '/paths/friends-intro',
    },
    {
      id: 'partner',
      title: 'آینه پارتنرم',
      subtitle: 'آینه دوطرفه: تو و پارتنرت',
      description: 'من و پارتنرم چقدر عمیقاً همدیگر را می‌شناسیم؟',
      icon: 'solar:heart-bold',
      gradient: 'linear-gradient(135deg, #FF6B9D 0%, #C9184A 100%)',
      bgColor: '#FFF5F7',
      path: '/paths/partner-intro',
    },
    {
      id: 'relationship',
      title: 'آینه رابطه‌ام',
      subtitle: 'آینه‌ای برای رابطه‌ی شما',
      description: 'رابطه ما واقعاً چقدر سالم و هماهنگ است؟',
      icon: 'game-icons:lovers',
      gradient: 'linear-gradient(135deg, #AB47BC 0%, #7B1FA2 100%)',
      bgColor: '#F3E5F5',
      path: '/paths/relationship-intro',
    },
  ];

  const handleMirrorClick = (path, mirrorId) => {
    const assessment = completedAssessments[mirrorId];
    if (assessment?.completed && assessment?.hasResults) {
      // اگر آزمون داده شده و نتایج آماده است، به نتایج برو
      router.push('/dashboard/results');
    } else {
      // در غیر این صورت به صفحه معرفی برو
      router.push(path);
    }
  };

  const handleCopyLink = (shareLink, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(shareLink);
    // می‌تونید یک toast نشان بدید
    alert('لینک کپی شد! ✅');
  };

  const handleViewResults = (e) => {
    e.stopPropagation();
    router.push('/dashboard/results');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F9FA 100%)',
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Stack alignItems="center" spacing={2} sx={{ mb: 8 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              color: '#343D46',
              textAlign: 'center',
              fontSize: { xs: '2rem', md: '2.5rem' },
            }}
          >
            به پلتفرم آینه من خوش اومدی! 👋
          </Typography>

          <Typography
            variant="h5"
            sx={{
              color: '#6B7684',
              textAlign: 'center',
              fontWeight: 400,
              maxWidth: 600,
            }}
          >
            برای شروع، رو به کدام آینه می‌ایستی؟
          </Typography>
        </Stack>

        {/* آینه‌ها */}
        <Stack spacing={4}>
          {mirrors.map((mirror, index) => (
            <Card
              key={mirror.id}
              onClick={() => handleMirrorClick(mirror.path, mirror.id)}
              sx={{
                cursor: 'pointer',
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(52, 61, 70, 0.08)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                border:
                  completedAssessments[mirror.id]?.completed && mirror.id === 'friends'
                    ? `2px solid #B2BEB5`
                    : completedAssessments[mirror.id]?.completed && mirror.id === 'partner'
                      ? `2px solid #FF6B9D`
                      : completedAssessments[mirror.id]?.completed && mirror.id === 'relationship'
                        ? `2px solid #AB47BC`
                        : 'none',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 16px 48px rgba(52, 61, 70, 0.12)',
                },
              }}
            >
              <CardContent sx={{ p: 0 }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
                  {/* بخش چپ - آیکون */}
                  <Box
                    sx={{
                      width: { xs: '100%', md: 200 },
                      background: mirror.gradient,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      py: { xs: 4, md: 0 },
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {/* Pattern background */}
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        opacity: 0.1,
                        backgroundImage:
                          'radial-gradient(circle at 20px 20px, white 2px, transparent 0)',
                        backgroundSize: '40px 40px',
                      }}
                    />
                    <Box
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <Iconify icon={mirror.icon} width={40} sx={{ color: 'white' }} />
                    </Box>
                  </Box>

                  {/* بخش راست - محتوا */}
                  <Box sx={{ flex: 1, p: { xs: 3, md: 4 } }}>
                    <Stack spacing={2}>
                      <Box>
                        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 0.5 }}>
                          <Typography
                            variant="h4"
                            sx={{
                              fontWeight: 700,
                              color: '#343D46',
                            }}
                          >
                            {index + 1}. {mirror.title}
                          </Typography>
                          {completedAssessments[mirror.id]?.completed && (
                            <Chip
                              label="تکمیل شده"
                              size="small"
                              sx={{
                                bgcolor: '#E8F5E9',
                                color: '#2E7D32',
                                fontWeight: 600,
                                height: 24,
                              }}
                              icon={<Iconify icon="solar:check-circle-bold" width={16} />}
                            />
                          )}
                        </Stack>
                        <Typography
                          variant="body2"
                          sx={{
                            color: '#6B7684',
                            fontWeight: 500,
                          }}
                        >
                          {mirror.subtitle}
                        </Typography>
                      </Box>

                      <Typography
                        variant="body1"
                        sx={{
                          color: '#343D46',
                          lineHeight: 1.7,
                        }}
                      >
                        {mirror.description}
                      </Typography>

                      {/* دکمه‌ها */}
                      <Box sx={{ pt: 1 }}>
                        {completedAssessments[mirror.id]?.completed ? (
                          <Stack spacing={2}>
                            {/* لینک اشتراک‌گذاری */}
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                bgcolor: '#E3F2FD',
                                border: '1px solid #90CAF9',
                              }}
                            >
                              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                                <Iconify
                                  icon="solar:link-bold"
                                  width={18}
                                  sx={{ color: '#1976D2' }}
                                />
                                <Typography variant="subtitle2" sx={{ color: '#1565C0' }}>
                                  لینک اشتراک‌گذاری:
                                </Typography>
                              </Stack>
                              <Stack direction="row" spacing={1} alignItems="center">
                                <Typography
                                  variant="body2"
                                  sx={{
                                    flex: 1,
                                    color: '#0D47A1',
                                    bgcolor: 'white',
                                    p: 1,
                                    borderRadius: 1,
                                    fontSize: '0.75rem',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {completedAssessments[mirror.id].shareLink}
                                </Typography>
                                <IconButton
                                  size="small"
                                  onClick={(e) =>
                                    handleCopyLink(completedAssessments[mirror.id].shareLink, e)
                                  }
                                  sx={{
                                    bgcolor: '#1976D2',
                                    color: 'white',
                                    '&:hover': { bgcolor: '#1565C0' },
                                  }}
                                >
                                  <Iconify icon="solar:copy-bold" width={16} />
                                </IconButton>
                              </Stack>
                            </Box>

                            {/* دکمه‌های مشاهده */}
                            {completedAssessments[mirror.id].hasResults && (
                              <Stack direction="row" spacing={2}>
                                <Button
                                  fullWidth
                                  variant="contained"
                                  size="large"
                                  startIcon={<Iconify icon="solar:users-group-rounded-bold" />}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    router.push('/dashboard/friends');
                                  }}
                                  sx={{
                                    background: mirror.gradient,
                                    '&:hover': {
                                      opacity: 0.9,
                                    },
                                  }}
                                >
                                  مشاهده دوستان
                                </Button>
                                <Button
                                  fullWidth
                                  variant="outlined"
                                  size="large"
                                  startIcon={<Iconify icon="solar:chart-2-bold" />}
                                  onClick={handleViewResults}
                                  sx={{
                                    borderColor: mirror.gradient,
                                    color:
                                      mirror.id === 'friends'
                                        ? '#B2BEB5'
                                        : mirror.id === 'partner'
                                          ? '#FF6B9D'
                                          : '#AB47BC',
                                    '&:hover': {
                                      borderColor: mirror.gradient,
                                      bgcolor: 'action.hover',
                                    },
                                  }}
                                >
                                  مشاهده نتایج
                                </Button>
                              </Stack>
                            )}
                          </Stack>
                        ) : (
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            sx={{
                              color: '#B2BEB5',
                              fontWeight: 600,
                            }}
                          >
                            <Typography variant="body2">ورود به مسیر</Typography>
                            <Iconify icon="solar:arrow-left-bold" width={20} />
                          </Stack>
                        )}
                      </Box>
                    </Stack>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {/* Footer info */}
        <Box
          sx={{
            mt: 8,
            p: 3,
            borderRadius: 2,
            bgcolor: '#F8F9FA',
            textAlign: 'center',
          }}
        >
          <Iconify icon="solar:info-circle-bold" width={32} sx={{ color: '#B2BEB5', mb: 1 }} />
          <Typography variant="body2" sx={{ color: '#6B7684', lineHeight: 1.7 }}>
            هر مسیر، یک تجربه منحصربه‌فرد برای شناخت عمیق‌تر خودت و روابطت است.
            <br />
            با آرامش و صداقت، آینه‌ای را انتخاب کن که بیشتر با آن احساس آمادگی می‌کنی.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
