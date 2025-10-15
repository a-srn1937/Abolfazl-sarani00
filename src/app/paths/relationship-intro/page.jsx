import { CONFIG } from 'src/global-config';
import { SimpleBackLayout } from 'src/layouts/simple-back';

import { RelationshipIntroView } from 'src/sections/intro';

// ----------------------------------------------------------------------

export const metadata = { title: `آینه رابطه - ${CONFIG.appName}` };

export default function Page() {
  return (
    <SimpleBackLayout>
      <RelationshipIntroView />
    </SimpleBackLayout>
  );
}
