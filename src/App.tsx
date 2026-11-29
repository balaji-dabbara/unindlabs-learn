import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { paths } from './data/curriculum';
import { HomePage } from './pages/HomePage';
import { LabPage } from './pages/LabPage';
import { LessonPage } from './pages/LessonPage';
import { PathPage } from './pages/PathPage';
import { SetupPage } from './pages/SetupPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SpecialisationsPage } from './pages/SpecialisationsPage';

/** Launchpad links to `/academy/<launchpadId>`; send them to the matching LMS path. */
function AcademyRedirect() {
  const { launchpadId } = useParams();
  const path = paths.find((item) => item.launchpadId === launchpadId);
  return <Navigate to={path ? `/paths/${path.id}` : '/'} replace />;
}

/** Start each new page at the top, unless the link points at a section. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/specialisations" element={<SpecialisationsPage />} />
        <Route path="/academy" element={<Navigate to="/" replace />} />
        <Route path="/academy/:launchpadId" element={<AcademyRedirect />} />
        {paths.map((path) => (
          <Route key={path.id}>
            <Route path={`/paths/${path.id}`} element={<PathPage path={path} />} />
            <Route path={`/paths/${path.id}/setup`} element={<SetupPage path={path} />} />
            <Route path={`/paths/${path.id}/lessons/:lessonId`} element={<LessonPage path={path} />} />
            <Route path={`/paths/${path.id}/labs/:moduleId`} element={<LabPage path={path} />} />
          </Route>
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
