import { CONFIG } from 'src/global-config';

import { ResultsView } from 'src/sections/assessment';

// ----------------------------------------------------------------------

export const metadata = { title: `نتایج - ${CONFIG.appName}` };

export default function Page({ searchParams }) {
  const type = searchParams?.type || 'friends';

  return (
    <ResultsView type={type} />
  );
}
