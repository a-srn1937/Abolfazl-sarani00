import { CONFIG } from 'src/global-config';

import { QuizView } from 'src/sections/assessment';

// ----------------------------------------------------------------------

export const metadata = { title: `شناخت متقابل - ${CONFIG.appName}` };

export default function Page({ params }) {
  const { token } = params;

  // TODO: دریافت نوع از token
  const type = 'friends'; // یا از API دریافت شود

  return <QuizView type={type} isPublic />;
}
