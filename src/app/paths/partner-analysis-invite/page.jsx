import { CONFIG } from 'src/global-config';
import { SimpleBackLayout } from 'src/layouts/simple-back';

import { PartnerAnalysisInviteView } from 'src/sections/invite';

// ----------------------------------------------------------------------

export const metadata = { title: `دعوت به تحلیل رابطه - ${CONFIG.appName}` };

export default function Page({ searchParams }) {
  const inviterName = searchParams?.inviter || 'پارتنرت';
  const partnerName = searchParams?.partner || 'عزیز';

  return (
    <SimpleBackLayout>
      <PartnerAnalysisInviteView inviterName={inviterName} partnerName={partnerName} />
    </SimpleBackLayout>
  );
}
