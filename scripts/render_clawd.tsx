#!/usr/bin/env bun
/**
 * Renders the Clawd component to a file for visual inspection.
 */
import { render } from '@anthropic/ink';
import React from 'react';
import { Clawd } from '../src/components/LogoV2/Clawd.js';
import { ThemeProvider } from '../packages/@ant/ink/src/theme/ThemeProvider.js';

const { waitUntilExit } = render(React.createElement(ThemeProvider, null, React.createElement(Clawd, null)));

// Keep the process alive for a moment so Ink renders
setTimeout(() => {
  process.exit(0);
}, 500);
