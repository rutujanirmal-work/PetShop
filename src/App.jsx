import LandingV1 from './components/LandingV1/LandingV1'
import LandingV2 from './components/LandingV2/LandingV2'
import { normalizePath } from './components/common/utils/normalizePath'

// Landing-page versions (design proposals for the client), opened by URL:
//   /v1  clean white, ink and WhatsApp green
//   /v2  red-orange hero card, navy and sunflower yellow
// "/" shows Version 1 for now. Each version is its own page (full page
// loads between them), so no router library ships with the site.
const PAGES = {
  '/': LandingV1,
  '/v1': LandingV1,
  '/v2': LandingV2,
}

function App({ path }) {
  const Page = PAGES[normalizePath(path)] ?? LandingV1
  return <Page />
}

export default App
