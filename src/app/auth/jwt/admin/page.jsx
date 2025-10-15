import { CONFIG } from 'src/global-config';

import { AdminLoginView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `ورود ادمین - ${CONFIG.appName}` };

export default function Page() {
  return <AdminLoginView />;
}
