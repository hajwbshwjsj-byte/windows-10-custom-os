/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { OSProvider } from './context/OSContext';
import Desktop from './components/os/Desktop';

export default function App() {
  return (
    <OSProvider>
      <Desktop />
    </OSProvider>
  );
}
