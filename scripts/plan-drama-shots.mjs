#!/usr/bin/env node
/**
 * Zero-dependency storyboard shot planner & MCP tools/list probe for Luroa Studio.
 * Validates aspect ratios, MiniMax H3 duration (4-15s), and GPT Image 2.6 resolutions.
 */

const VALID_RATIOS = new Set(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9', '3:2', '2:3']);
const VALID_VIDEO_RES = new Set(['480p', '768p']);
const VALID_IMAGE_RES = new Set(['1K', '2K', '4K']);

export function buildShotPlan({ topic, ratio = '9:16', resolution = '768p', imageRes = '2K', duration = 10, shots = 3 }) {
  if (!topic || !topic.trim()) throw new Error('topic is required');
  if (!VALID_RATIOS.has(ratio)) throw new Error(`Unsupported aspect ratio: ${ratio}`);
  if (!VALID_VIDEO_RES.has(resolution)) throw new Error(`Unsupported video resolution: ${resolution}`);
  if (!VALID_IMAGE_RES.has(imageRes)) throw new Error(`Unsupported image resolution: ${imageRes}`);
  if (!Number.isInteger(duration) || duration < 4 || duration > 15) {
    throw new Error(`Duration must be an integer between 4 and 15 seconds (got ${duration})`);
  }
  if (!Number.isInteger(shots) || shots < 1 || shots > 20) {
    throw new Error(`Shots must be between 1 and 20 (got ${shots})`);
  }

  const beats = ['Establishing hook', 'Dialogue escalation', 'Emotional turn', 'Cliffhanger payoff'];
  const list = [];
  for (let i = 0; i < shots; i++) {
    const beat = beats[i % beats.length];
    list.push({
      shot: i + 1,
      beat,
      keyframe: {
        model: 'gpt-image-2-6',
        resolution: imageRes,
        aspect_ratio: ratio,
        prompt: `${topic} — Shot ${i + 1} (${beat}), consistent lead character wardrobe and lighting`,
      },
      clip: {
        model: 'minimax-h3',
        resolution,
        aspect_ratio: ratio,
        duration_sec: duration,
        native_audio: true,
        continuity: i === 0 ? 'initial_keyframe' : 'extend_from_previous_tail_frame',
      },
    });
  }

  return {
    studio: 'Luroa',
    endpoints: {
      openapi: 'https://luroa.ai/api/v1/openapi.json',
      mcp: 'https://luroa.ai/api/mcp',
      pricing_md: 'https://luroa.ai/pricing.md',
    },
    total_duration_sec: duration * shots,
    shots: list,
  };
}

async function probeMcp() {
  const res = await fetch('https://luroa.ai/api/mcp', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} }),
  });
  console.log(JSON.stringify({ status: res.status, contentType: res.headers.get('content-type') }, null, 2));
}

function selfTest() {
  const plan = buildShotPlan({ topic: '서울 빗속 옥상 재회', ratio: '9:16', resolution: '768p', duration: 10, shots: 3 });
  if (plan.shots.length !== 3 || plan.total_duration_sec !== 30) throw new Error('shot count mismatch');
  if (plan.shots[1].clip.continuity !== 'extend_from_previous_tail_frame') throw new Error('continuity check failed');
  let threw = false;
  try { buildShotPlan({ topic: 'bad', duration: 25 }); } catch { threw = true; }
  if (!threw) throw new Error('expected invalid duration error');
  console.log('SELF-TEST PASS (3/3 assertions)');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes('--self-test')) {
    selfTest();
  } else if (args.includes('--probe-mcp')) {
    await probeMcp();
  } else {
    const getArg = (flag, fallback) => {
      const idx = args.indexOf(flag);
      return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
    };
    const plan = buildShotPlan({
      topic: getArg('--topic', 'Neon alley reunion in Seoul'),
      ratio: getArg('--ratio', '9:16'),
      resolution: getArg('--resolution', '768p'),
      imageRes: getArg('--image-res', '2K'),
      duration: Number(getArg('--duration', '10')),
      shots: Number(getArg('--shots', '3')),
    });
    console.log(JSON.stringify(plan, null, 2));
  }
}
