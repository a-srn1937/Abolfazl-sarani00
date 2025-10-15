import { CONFIG } from 'src/global-config';

import { QuizView } from 'src/sections/assessment';

// ----------------------------------------------------------------------

export const metadata = { title: `پاسخ به سوالات - ${CONFIG.appName}` };

export default function Page({ params }) {
  const { type } = params;

  return <QuizView type={type} />;
}
