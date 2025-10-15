import { CONFIG } from 'src/global-config';

import { UserLoginView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `ورود کاربر - ${CONFIG.appName}` };

export default function Page() {
  return <UserLoginView />;
}
