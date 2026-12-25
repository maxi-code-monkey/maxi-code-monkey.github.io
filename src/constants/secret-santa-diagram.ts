import type { Arrangement } from '../components/SecretSantaDiagram/types';

/** Read out in place of the drawing. */
export const DESCRIPTION =
  'Architecture: the browser calls the API, which checks who is asking through Google sign-in and calls the services. The services hold the rules and secrecy, and are the only part that talks to Postgres, Gmail and link previews.';

export const NODE_HEIGHT = 46;

export const wide: Arrangement = {
  viewBox: '0 0 600 236',
  nodes: [
    { x: 150, y: 4, width: 130, title: 'Google sign-in', detail: 'who is asking?' },
    { x: 2, y: 94, width: 100, title: 'Browser', main: true },
    { x: 150, y: 94, width: 130, title: 'API', main: true },
    { x: 328, y: 94, width: 130, title: 'Services', detail: 'rules + secrecy', main: true },
    { x: 506, y: 94, width: 92, title: 'Postgres', main: true },
    { x: 238, y: 186, width: 145, title: 'Gmail', detail: 'invitations, results' },
    { x: 403, y: 186, width: 120, title: 'Link previews' },
  ],
  arrows: [
    'M102 117H144',
    'M280 117H322',
    'M458 117H500',
    'M215 50V88',
    'M375 140V163H311V180',
    'M411 140V163H463V180',
  ],
};

export const tall: Arrangement = {
  viewBox: '0 0 300 372',
  nodes: [
    { x: 2, y: 4, width: 130, title: 'Browser', main: true },
    { x: 2, y: 94, width: 130, title: 'API', main: true },
    { x: 2, y: 184, width: 130, title: 'Services', detail: 'rules + secrecy', main: true },
    { x: 2, y: 322, width: 130, title: 'Postgres', main: true },
    { x: 172, y: 94, width: 126, title: 'Google sign-in', detail: 'who is asking?' },
    { x: 172, y: 184, width: 126, title: 'Gmail', detail: 'invitations, results' },
    { x: 172, y: 254, width: 126, title: 'Link previews' },
  ],
  arrows: [
    'M67 50V88',
    'M67 140V178',
    'M67 230V316',
    'M172 117H138',
    'M132 207H166',
    'M132 219H150V277H166',
  ],
};
