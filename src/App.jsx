import clientsData from './data/clients.json';
import { resolveClient } from './data/resolveClient';
import ClinicLanding from './components/ClinicLanding';
import LeadDirectory from './components/LeadDirectory';

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const showDirectory = params.get('list') === '1';

  if (showDirectory) {
    return <LeadDirectory clients={clientsData.clients} studio={clientsData.studio} />;
  }

  const requestedSlug = params.get('c') || clientsData.defaultSlug;
  const slug = clientsData.clients[requestedSlug] ? requestedSlug : clientsData.defaultSlug;
  const client = resolveClient(clientsData.clients[slug]);
  const isPreview = params.get('preview') !== '0';

  return (
    <ClinicLanding
      client={client}
      slug={slug}
      studio={clientsData.studio}
      isPreview={isPreview}
    />
  );
}
