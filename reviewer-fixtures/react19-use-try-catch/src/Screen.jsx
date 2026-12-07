import { use, Suspense } from 'react';

function Message({ promise }) {
  try {
    return <p>{use(promise)}</p>;
  } catch {
    return <p>Could not load</p>;
  }
}

export function Screen({ promise }) {
  return <Suspense fallback={<p>Loading</p>}><Message promise={promise} /></Suspense>;
}
