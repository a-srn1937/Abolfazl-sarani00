'use client';

import { usePathname } from 'next/navigation';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';

import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    {
      label: 'مشاهده دوستان',
      icon: 'solar:users-group-rounded-bold-duotone',
      path: '/dashboard/friends',
    },
    {
      label: 'خانه',
      icon: 'solar:home-2-bold-duotone',
      path: '/dashboard',
    },
    {
      label: 'پروفایل',
      icon: 'solar:user-rounded-bold-duotone',
      path: '/dashboard/profile',
    },
  ];

  const currentIndex = (() => {
    const exact = navItems.findIndex((item) => pathname === item.path);
    if (exact !== -1) return exact;
    const candidates = navItems
      .map((item, idx) => ({ idx, len: pathname?.startsWith(item.path) ? item.path.length : -1 }))
      .sort((a, b) => b.len - a.len);
    return candidates[0]?.len > 0 ? candidates[0].idx : 0;
  })();

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        borderTop: '1px solid',
        borderColor: 'divider',
        borderRadius: '50%',
      }}
      elevation={3}
    >
      <BottomNavigation
        showLabels
        value={currentIndex}
        onChange={(event, newValue) => {
          router.push(navItems[newValue].path);
        }}
        sx={{
          height: 75,
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            color: 'text.secondary',
          },
          '& .Mui-selected': {
            color: 'text.secondary',
          },
        }}
      >
        {navItems.map((item, index) => (
          <BottomNavigationAction
            key={item.path}
            label={item.label}
            icon={
              <Box
                sx={{
                  mb: 0.3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 120,
                  height: 120,
                  borderRadius: '44px',
                  bgcolor: currentIndex === index ? '#D3D3D3' : 'transparent',
                  color: currentIndex === index ? 'common.white' : 'text.secondary',
                  transition: 'all 0.2s',
                }}
              >
                <Iconify icon={item.icon} width={30} height={30} />
              </Box>
            }
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
