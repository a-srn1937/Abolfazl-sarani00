import { CONFIG } from 'src/global-config';

import { FriendsView } from 'src/sections/assessment';

// ----------------------------------------------------------------------

export const metadata = { title: `دوستان - ${CONFIG.appName}` };

export default function Page() {
  return (
    <FriendsView />
  );
}
