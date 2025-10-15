import { CONFIG } from 'src/global-config';
import { SimpleBackLayout } from 'src/layouts/simple-back';

import { FriendInviteView } from 'src/sections/invite';

// ----------------------------------------------------------------------

export const metadata = { title: `دعوت دوستانه - ${CONFIG.appName}` };

export default function Page({ searchParams }) {
  const inviterName = searchParams?.name || 'دوستت';

  return (
    <SimpleBackLayout>
      <FriendInviteView inviterName={inviterName} />
    </SimpleBackLayout>
  );
}
