import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App';

export function render(pathname: string): string {
  return renderToString(
    <StaticRouter location={pathname}>
      <AppContent />
    </StaticRouter>,
  );
}
