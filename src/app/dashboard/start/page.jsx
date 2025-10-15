import { CONFIG } from 'src/global-config';

import { StartView } from 'src/sections/assessment';

// ----------------------------------------------------------------------

export const metadata = { title: `شروع - ${CONFIG.appName}` };

export default function Page() {
  return <StartView />;
}
