import { CONFIG } from 'src/global-config';
import { SimpleBackLayout } from 'src/layouts/simple-back';

import { FriendsIntroView } from 'src/sections/intro';

// ----------------------------------------------------------------------

export const metadata = { title: `تصویر تو در آینه‌ی دوستان - ${CONFIG.appName}` };

export default function Page() {
  return (
    <SimpleBackLayout>
      <FriendsIntroView />
    </SimpleBackLayout>
  );
}
