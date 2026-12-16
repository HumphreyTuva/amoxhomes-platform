import { useEffect, useState } from 'react';
import { Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { getBoot, loadBoot } from './lib/api.js';
import { BlogDetail, BlogList } from './pages/Blog.jsx';
import FormPage from './pages/FormPage.jsx';
import Home from './pages/Home.jsx';
import HouseDetail from './pages/HouseDetail.jsx';
import Houses from './pages/Houses.jsx';
import NotFound from './pages/NotFound.jsx';
import Reviews from './pages/Reviews.jsx';
import { About, Landlords, Legal, Services } from './pages/Static.jsx';
import Thanks from './pages/Thanks.jsx';

function RequestPage() {
  const { kind } = useParams();
  return <FormPage apiPath={`/api/site/services/${kind}/`} postTo={`/api/site/request/${kind}/`} />;
}

export default function App() {
  const [ready, setReady] = useState(!!getBoot());
  const [bootError, setBootError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    if (ready) return;
    let active = true;
    loadBoot()
      .then(() => { if (active) { setBootError(false); setReady(true); } })
      .catch(() => { if (active) setBootError(true); });
    return () => { active = false; };
  }, [ready, retry]);
  if (!ready) return (
    <main className="min-h-screen grid place-items-center bg-mist px-5 py-12 text-center">
      <section className="max-w-md rounded-2xl bg-white p-7 shadow-sm" aria-live="polite">
        <h1 className="text-xl font-extrabold text-navy">{bootError ? 'AMOXHomes is temporarily unavailable' : 'Loading AMOXHomes…'}</h1>
        <p className="mt-2 text-slate-600">{bootError ? 'We could not connect to the site right now. Please try again in a moment.' : 'Connecting to the site…'}</p>
        {bootError && <button type="button" onClick={() => { setBootError(false); setRetry((n) => n + 1); }} className="mt-5 rounded-full bg-brand px-5 py-2.5 font-semibold text-white">Try again</button>}
      </section>
    </main>
  );

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/houses" element={<Houses />} />
        <Route path="/houses/near/:institution" element={<Houses />} />
        <Route path="/houses/:slug" element={<HouseDetail />} />
        <Route path="/services" element={<Services />} />
        <Route path="/request/:kind" element={<RequestPage />} />
        <Route path="/landlords" element={<Landlords />} />
        <Route path="/landlords/list" element={<FormPage apiPath="/api/site/landlords/list/" postTo="/api/site/landlords/list/send/" />} />
        <Route path="/providers" element={<FormPage apiPath="/api/site/providers/" postTo="/api/site/providers/send/" />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<FormPage apiPath="/api/site/contact/" postTo="/api/site/contact/send/" />} />
        <Route path="/thanks" element={<Thanks />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogDetail />} />
        <Route path="/privacy" element={<Legal page="privacy" />} />
        <Route path="/terms" element={<Legal page="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
