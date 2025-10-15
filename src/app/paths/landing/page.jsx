import { CONFIG } from 'src/global-config';

import { LandingView } from 'src/sections/home';

// ----------------------------------------------------------------------

export const metadata = { title: `آینه من - ${CONFIG.appName}` };

export default function Page() {
  return <LandingView />;
}
