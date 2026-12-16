import { Navigate, Route, Routes } from 'react-router-dom';
import { PROCEDURES } from '../data/procedures';
import { ContatoPage } from '../pages/ContatoPage';
import { DepoimentosPage } from '../pages/DepoimentosPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PoliticaPrivacidadePage } from '../pages/PoliticaPrivacidadePage';
import { ProcedimentoDetailPage } from '../pages/ProcedimentoDetailPage';
import { ProcedimentosPage } from '../pages/ProcedimentosPage';
import { QuemSomosPage } from '../pages/QuemSomosPage';
import { ResultadosPage } from '../pages/ResultadosPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="/quem-somos" element={<QuemSomosPage />} />
      <Route path="/quem-somos/" element={<QuemSomosPage />} />

      <Route path="/procedimentos" element={<ProcedimentosPage />} />
      <Route path="/procedimentos/" element={<ProcedimentosPage />} />
      <Route
        path="/procedimentos-faciais"
        element={<ProcedimentosPage initialFocus="faciais" />}
      />
      <Route
        path="/procedimentos-faciais/"
        element={<ProcedimentosPage initialFocus="faciais" />}
      />
      <Route
        path="/procedimentos-corporais"
        element={<ProcedimentosPage initialFocus="corporais" />}
      />
      <Route
        path="/procedimentos-corporais/"
        element={<ProcedimentosPage initialFocus="corporais" />}
      />

      <Route path="/procedimentos/:slug" element={<ProcedimentoDetailPage />} />
      <Route path="/procedimentos/:slug/" element={<ProcedimentoDetailPage />} />

      {/* Redirecionamentos do antigo nome Preenchimento Facial → Full Face */}
      <Route
        path="/preenchimento-facial-em-duque-de-caxias"
        element={<Navigate to="/procedimentos/full-face/" replace />}
      />
      <Route
        path="/preenchimento-facial-em-duque-de-caxias/"
        element={<Navigate to="/procedimentos/full-face/" replace />}
      />
      <Route
        path="/procedimentos/preenchimento-facial"
        element={<Navigate to="/procedimentos/full-face/" replace />}
      />
      <Route
        path="/procedimentos/preenchimento-facial/"
        element={<Navigate to="/procedimentos/full-face/" replace />}
      />

      {/* Alias diretos das URLs SEO citadas na copy */}
      {PROCEDURES.map((proc) => (
        <Route
          key={proc.legacyAliasPath}
          path={proc.legacyAliasPath}
          element={<Navigate to={`/procedimentos/${proc.slug}/`} replace />}
        />
      ))}

      <Route path="/resultados" element={<ResultadosPage />} />
      <Route path="/resultados/" element={<ResultadosPage />} />

      <Route path="/depoimentos" element={<DepoimentosPage />} />
      <Route path="/depoimentos/" element={<DepoimentosPage />} />

      <Route path="/contato" element={<ContatoPage />} />
      <Route path="/contato/" element={<ContatoPage />} />

      <Route path="/politica-de-privacidade" element={<PoliticaPrivacidadePage />} />
      <Route path="/politica-de-privacidade/" element={<PoliticaPrivacidadePage />} />

      <Route path="/404" element={<NotFoundPage />} />
      <Route path="/404/" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
