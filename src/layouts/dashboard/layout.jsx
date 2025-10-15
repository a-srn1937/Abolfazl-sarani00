'use client';

import { merge } from 'es-toolkit';
import { usePathname } from 'next/navigation';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { useTheme } from '@mui/material/styles';
import IconButton, { iconButtonClasses } from '@mui/material/IconButton';

import { useRouter } from 'src/routes/hooks';

import { _contacts, _notifications } from 'src/_mock';

import { Logo } from 'src/components/logo';
import { Iconify } from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

import { useMockedUser } from 'src/auth/hooks';

import { VerticalDivider } from './content';
import { UI_CONFIG } from '../../global-config';
import { NavHorizontal } from './nav-horizontal';
import { Searchbar } from '../components/searchbar';
import { _workspaces } from '../nav-config-workspace';
import { SettingsButton } from '../components/settings-button';
import { LanguagePopover } from '../components/language-popover';
import { ContactsPopover } from '../components/contacts-popover';
import { WorkspacesPopover } from '../components/workspaces-popover';
import { navData as dashboardNavData } from '../nav-config-dashboard';
import { dashboardLayoutVars, dashboardNavColorVars } from './css-vars';
import { NotificationsDrawer } from '../components/notifications-drawer';
import { MainSection, layoutClasses, HeaderSection, LayoutSection } from '../core';

// ----------------------------------------------------------------------

export function DashboardLayout({ sx, cssVars, children, slotProps, layoutQuery = 'lg' }) {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const { user } = useMockedUser();

  const settings = useSettingsContext();

  const navVars = dashboardNavColorVars(theme, settings.state.navColor, settings.state.navLayout);


  const navData = slotProps?.nav?.data ?? dashboardNavData;

  const isNavMini = settings.state.navLayout === 'mini';
  const isNavHorizontal = settings.state.navLayout === 'horizontal';
  const isNavVertical = isNavMini || settings.state.navLayout === 'vertical';

  const canDisplayItemByRole = (allowedRoles) => !allowedRoles?.includes(user?.role);

  const renderHeader = () => {
    const backRoutes = ['/dashboard/results', '/dashboard/friends'];
    const isBackPage = backRoutes.some((p) => pathname?.startsWith(p));
    const headerSlotProps = {
      container: {
        maxWidth: false,
        sx: {
          ...(isNavVertical && { px: { [layoutQuery]: 5 } }),
          ...(isNavHorizontal && {
            height: { [layoutQuery]: 'var(--layout-nav-horizontal-height)' },
            [`& .${iconButtonClasses.root}`]: { color: 'var(--layout-nav-text-secondary-color)' },
          }),
          bgcolor: '#f8f9fa',
          
        },
      },
    };

    const headerSlots = {
      topArea: (
        <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
          This is an info Alert.
        </Alert>
      ),
      bottomArea: isNavHorizontal ? (
        <NavHorizontal
          data={navData}
          layoutQuery={layoutQuery}
          cssVars={navVars.section}
          checkPermissions={canDisplayItemByRole}
        />
      ) : null,
      leftArea: (
        <Stack direction="row" alignItems="center" spacing={1}>
          {isBackPage ? (
            <IconButton onClick={() => router.back()}>
              <Iconify icon="solar:arrow-right-bold" width={22} />
            </IconButton>
          ) : (
            <Logo sx={{ cursor: 'pointer' }} onClick={() => router.push('/dashboard')} />
          )}

          {/** @slot Divider */}
          {isNavHorizontal && (
            <VerticalDivider sx={{ [theme.breakpoints.up(layoutQuery)]: { display: 'flex' } }} />
          )}

          {/** @slot Workspace popover */}
          {UI_CONFIG.workspaces && (
            <WorkspacesPopover
              data={_workspaces}
              sx={{ ...(isNavHorizontal && { color: 'var(--layout-nav-text-primary-color)' }) }}
            />
          )}
        </Stack>
      ),
      rightArea: (
        <Stack direction="row" alignItems="center" spacing={{ xs: 0, sm: 0.75 }}>
          {isBackPage ? null : (
            <>
          {UI_CONFIG.searchbar && <Searchbar data={navData} />}
          {/** @slot Language popover */}
          {UI_CONFIG.localization && (
            <LanguagePopover
              data={[
                { value: 'en', label: 'English', countryCode: 'GB' },
                { value: 'fr', label: 'French', countryCode: 'FR' },
                { value: 'vi', label: 'Vietnamese', countryCode: 'VN' },
                { value: 'cn', label: 'Chinese', countryCode: 'CN' },
                { value: 'ar', label: 'Arabic', countryCode: 'SA' },
              ]}
            />
          )}

          {/** @slot Notifications popover */}
          {UI_CONFIG.notification && <NotificationsDrawer data={_notifications} />}

          {/** @slot Contacts popover */}
          {UI_CONFIG.contacts && <ContactsPopover data={_contacts} />}

          {/** @slot Settings button */}
          {/* {UI_CONFIG.settings && <SettingsButton />} */}

          {/* {UI_CONFIG.account && <AccountDrawer data={_account} key={user?.id}/>} */}

          {/** @slot Avatar - Navigate to profile */}
          {/* <IconButton onClick={() => router.push(paths.feedback.profile)}>
            <Avatar src={user?.photoURL} alt={user?.displayName} sx={{ width: 36, height: 36 }}>
              {user?.displayName?.charAt(0).toUpperCase()}
            </Avatar>
          </IconButton> */}
            </>
          )}
        </Stack>
      ),
    };

    return (
      <HeaderSection
        layoutQuery={layoutQuery}
        disableElevation={isNavVertical}
        {...slotProps?.header}
        slots={{ ...headerSlots, ...slotProps?.header?.slots }}
        slotProps={merge(headerSlotProps, slotProps?.header?.slotProps ?? {})}
        sx={slotProps?.header?.sx}
      />
    );
  };

  const renderFooter = () => {
    const BottomNav = require('../simple-back/bottom-nav').BottomNav;
    return <BottomNav />;
  };

  const renderMain = () => (
    <Box sx={{ pb: 10 }}>
      <MainSection {...slotProps?.main}>{children}</MainSection>
    </Box>
  );

  return (
    <LayoutSection
      /** **************************************
       * @Header
       *************************************** */
      headerSection={renderHeader()}
      /** **************************************
       * @Sidebar
       *************************************** */
      sidebarSection={null}
      /** **************************************
       * @Footer
       *************************************** */
      footerSection={renderFooter()}
      /** **************************************
       * @Styles
       *************************************** */
      cssVars={{ ...dashboardLayoutVars(theme), ...navVars.layout, ...cssVars }}
      sx={[
        {
          [`& .${layoutClasses.sidebarContainer}`]: {
            [theme.breakpoints.up(layoutQuery)]: {
              pl: isNavMini ? 'var(--layout-nav-mini-width)' : 'var(--layout-nav-vertical-width)',
              transition: theme.transitions.create(['padding-left'], {
                easing: 'var(--layout-transition-easing)',
                duration: 'var(--layout-transition-duration)',
              }),
            },
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {renderMain()}
    </LayoutSection>
  );
}
