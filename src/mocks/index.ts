'use client';
// Side-effect barrel: registers every mock slice. Domain modules add their own import here
// (e.g. import './tickets';) — or import their slice module from the screen that needs it.
import './core';
import './notifications';
