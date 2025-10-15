import { CONFIG } from 'src/global-config';
import { SimpleBackLayout } from 'src/layouts/simple-back';

import { PartnerKnowingInviteView } from 'src/sections/invite';

// ----------------------------------------------------------------------

export const metadata = { title: `دعوت به شناخت متقابل - ${CONFIG.appName}` };

export default function Page({ searchParams }) {
  const inviterName = searchParams?.name || 'پارتنرت';

  return (
    <SimpleBackLayout>
      <PartnerKnowingInviteView inviterName={inviterName} />
    </SimpleBackLayout>
  );
}
