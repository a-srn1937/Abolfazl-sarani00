import { CONFIG } from 'src/global-config';
import { SimpleBackLayout } from 'src/layouts/simple-back';

import { PartnerIntroView } from 'src/sections/intro';

// ----------------------------------------------------------------------

export const metadata = { title: `آینه دوطرفه - ${CONFIG.appName}` };

export default function Page() {
  return (
    <SimpleBackLayout>
      <PartnerIntroView />
    </SimpleBackLayout>
  );
}
