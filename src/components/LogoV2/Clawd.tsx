import * as React from 'react';
import { Box, Text } from '@anthropic/ink';
import { env } from '../../utils/env.js';

export type ClawdPose =
  | 'default'
  | 'arms-up' // both arms raised (used during jump)
  | 'look-left' // both pupils shifted left
  | 'look-right'; // both pupils shifted right

type Props = {
  pose?: ClawdPose;
};

// 3-row terminal clawd shape:
//
//   ▜   ▛     ← row 1: ears (r1L + r1E(bg) + r1R)
//  ▐▛███▜▌    ← row 2: face (r2L + r2E(bg) + r2R)
//  ▜█████▛    ← row 3: body
//
// arms-up: ears widen to ▗▟/▙▖
// look-*: eye pupils shift within r2E using ▟/▙ instead of ▛/▜
type Segments = {
  /** row 1 left (no bg): ear */
  r1L: string;
  /** row 1 center (with bg): gap between ears */
  r1E: string;
  /** row 1 right (no bg): ear */
  r1R: string;
  /** row 2 left (no bg): face left edge */
  r2L: string;
  /** row 2 center (with bg): eyes */
  r2E: string;
  /** row 2 right (no bg): face right edge */
  r2R: string;
  /** row 3: body line */
  r3: string;
};

const POSES: Record<ClawdPose, Segments> = {
  default: { r1L: ' ▜', r1E: '   ', r1R: '▛', r2L: '▐', r2E: '▛███▜', r2R: '▌', r3: '▜█████▛' },
  'look-left': { r1L: ' ▜', r1E: '   ', r1R: '▛', r2L: '▐', r2E: '▟███▟', r2R: '▌', r3: '▜█████▛' },
  'look-right': { r1L: ' ▜', r1E: '   ', r1R: '▛', r2L: '▐', r2E: '▙███▙', r2R: '▌', r3: '▜█████▛' },
  'arms-up': { r1L: '▗▟', r1E: '   ', r1R: '▙▖', r2L: '▐', r2E: '▛███▜', r2R: '▌', r3: '▜█████▛' },
};

// Apple Terminal uses a bg-fill trick (see below), so only eye poses make
// sense. Arm poses fall back to default.
const APPLE_EYES: Record<ClawdPose, string> = {
  default: ' ▗   ▖ ',
  'look-left': ' ▘   ▘ ',
  'look-right': ' ▝   ▝ ',
  'arms-up': ' ▗   ▖ ',
};

export function Clawd({ pose = 'default' }: Props = {}): React.ReactNode {
  if (env.terminal === 'Apple_Terminal') {
    return <AppleTerminalClawd pose={pose} />;
  }
  const p = POSES[pose];
  return (
    <Box flexDirection="column">
      <Text>
        <Text color="clawd_body">{p.r1L}</Text>
        <Text color="clawd_body" backgroundColor="clawd_background">
          {p.r1E}
        </Text>
        <Text color="clawd_body">{p.r1R}</Text>
      </Text>
      <Text>
        <Text color="clawd_body">{p.r2L}</Text>
        <Text color="clawd_body" backgroundColor="clawd_background">
          {p.r2E}
        </Text>
        <Text color="clawd_body">{p.r2R}</Text>
      </Text>
      <Text color="clawd_body">{p.r3}</Text>
    </Box>
  );
}

function AppleTerminalClawd({ pose }: { pose: ClawdPose }): React.ReactNode {
  // Apple's Terminal renders vertical space between chars by default.
  // It does NOT render vertical space between background colors
  // so we use background color to draw the main shape.
  return (
    <Box flexDirection="column" alignItems="center">
      <Text backgroundColor="clawd_body">{' '.repeat(3)}</Text>
      <Text>
        <Text color="clawd_body">▗</Text>
        <Text color="clawd_background" backgroundColor="clawd_body">
          {APPLE_EYES[pose]}
        </Text>
        <Text color="clawd_body">▖</Text>
      </Text>
      <Text backgroundColor="clawd_body">{' '.repeat(7)}</Text>
    </Box>
  );
}
