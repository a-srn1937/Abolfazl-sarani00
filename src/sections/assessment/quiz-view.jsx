'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Radio from '@mui/material/Radio';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import RadioGroup from '@mui/material/RadioGroup';
import CardContent from '@mui/material/CardContent';
import LinearProgress from '@mui/material/LinearProgress';
import FormControlLabel from '@mui/material/FormControlLabel';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { getTitleByType, getQuestionsByType } from 'src/config/questions';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function QuizView({ type, isPublic = false }) {
  const router = useRouter();
  const questions = getQuestionsByType(type);
  const title = getTitleByType(type);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showShareLink, setShowShareLink] = useState(false);
  const shareLink = 'https://feedback.com/respond/abc123';

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const isFirstQuestion = currentQuestion === 0;
  const currentAnswer = answers[currentQuestion];

  const handleAnswer = (value) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: value }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      handleFinish();
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirstQuestion) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleFinish = () => {
    console.log('Answers:', answers);
    // TODO: ذخیره پاسخ‌ها در API
    if (isPublic) {
      // نمایش پیغام تشکر
      router.push('/thank-you');
    } else {
      // نمایش لینک اشتراک‌گذاری
      setShowShareLink(true);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    console.log('Link copied!');
  };

  const question = questions[currentQuestion];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 5 }}>
      <Box sx={{ maxWidth: 800, mx: 'auto', px: 2 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            {title}
          </Typography>
          {isPublic && (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              شناخت متقابل • {questions.length} سوال
            </Typography>
          )}
        </Box>

        {/* Progress */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                سوال {currentQuestion + 1} از {questions.length}
              </Typography>
              <Box sx={{ flex: 1 }}>
                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{ height: 8, borderRadius: 1 }}
                />
              </Box>
              <Typography variant="body2" fontWeight={600}>
                {Math.round(progress)}٪
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* Question Card */}
        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ mb: 4, lineHeight: 1.8 }}>
              {question.text}
            </Typography>

            <RadioGroup value={currentAnswer || ''} onChange={(e) => handleAnswer(e.target.value)}>
              <Stack spacing={2}>
                {question.options.map((option, index) => (
                  <Card
                    key={index}
                    variant="outlined"
                    sx={{
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      bgcolor: currentAnswer === option ? 'primary.lighter' : 'background.paper',
                      borderColor: currentAnswer === option ? 'primary.main' : 'divider',
                      borderWidth: currentAnswer === option ? 2 : 1,
                      '&:hover': {
                        borderColor: 'primary.main',
                        bgcolor: 'primary.lighter',
                      },
                    }}
                    onClick={() => handleAnswer(option)}
                  >
                    <CardContent sx={{ py: 2 }}>
                      <FormControlLabel
                        value={option}
                        control={<Radio />}
                        label={
                          <Typography variant="body1" fontWeight={500}>
                            {option}
                          </Typography>
                        }
                        sx={{ width: '100%', m: 0 }}
                      />
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <Card>
          <CardContent>
            <Stack direction="row" spacing={2} justifyContent="space-between">
              <Button
                variant="outlined"
                size="large"
                startIcon={<Iconify icon="solar:arrow-right-bold" />}
                onClick={handlePrev}
                disabled={isFirstQuestion}
              >
                سوال قبل
              </Button>

              <Button
                variant="contained"
                size="large"
                endIcon={
                  <Iconify
                    icon={isLastQuestion ? 'solar:check-circle-bold' : 'solar:arrow-left-bold'}
                  />
                }
                onClick={handleNext}
                disabled={!currentAnswer}
              >
                {isLastQuestion ? 'پایان' : 'سوال بعد'}
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Share Link after completion */}
        {showShareLink && (
          <Card sx={{ mt: 3, bgcolor: 'success.lighter' }}>
            <CardContent>
              <Box sx={{ textAlign: 'center', mb: 2 }}>
                <Iconify
                  icon="solar:check-circle-bold"
                  width={64}
                  sx={{ color: 'success.main', mb: 2 }}
                />
                <Typography variant="h5" sx={{ mb: 1, color: 'success.darker' }}>
                  تبریک! 🎉
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  سوالات با موفقیت تکمیل شد. حالا می‌تونی این لینک رو با دوستات به اشتراک بذاری
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Box
                  sx={{
                    flex: 1,
                    p: 2,
                    borderRadius: 1,
                    bgcolor: 'background.paper',
                    fontFamily: 'monospace',
                    wordBreak: 'break-all',
                  }}
                >
                  {shareLink}
                </Box>
                <Button variant="contained" onClick={handleCopyLink}>
                  کپی
                </Button>
              </Box>

              <Stack direction="row" spacing={2}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Iconify icon="solar:chart-square-bold" />}
                  onClick={() => router.push(paths.feedback.results)}
                >
                  مشاهده نتایج
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Iconify icon="solar:home-bold" />}
                  onClick={() => router.push(paths.feedback.root)}
                >
                  داشبورد
                </Button>
              </Stack>
            </CardContent>
          </Card>
        )}

        {/* Helper Text */}
        {!isPublic && !showShareLink && (
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              می‌تونی با دکمه &quot;سوال قبل&quot; به سوالات قبلی برگردی و پاسخت رو تغییر بدی
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}
