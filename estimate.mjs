#!/usr/bin/env node
/**
 * Zero-dependency LLM API Production Cost Estimator (Dec 2026)
 * Accounts for input tokens, output tokens, and Reasoning CoT / Agent Loop inflation.
 * Usage: node estimate.mjs --input 1000000 --output 250000 [--cot]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.join(dir, 'pricing-2026-12.json'), 'utf8'));

function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i >= 0 && process.argv[i + 1] ? Number(process.argv[i + 1]) : def;
}

const inputTokens = arg('--input', 1000000);
const outputTokens = arg('--output', 250000);
const includeCot = process.argv.includes('--cot');

const ranked = data.models.map((m) => {
  const effectiveOut = includeCot ? outputTokens * (1 + (m.cot_loop_inflation_pct || 0) / 100) : outputTokens;
  const costUsd = (inputTokens / 1e6) * m.input_usd_per_1m + (effectiveOut / 1e6) * m.output_usd_per_1m;
  return {
    model: m.model,
    provider: m.provider,
    input_1m: '$' + m.input_usd_per_1m.toFixed(2),
    output_1m: '$' + m.output_usd_per_1m.toFixed(2),
    ttft_ms: m.ttft_ms,
    tps: m.output_tokens_per_sec,
    est_usd: Number(costUsd.toFixed(4))
  };
}).sort((a, b) => a.est_usd - b.est_usd);

console.log(`LLM API Cost Estimate — Input: ${inputTokens.toLocaleString()} tok | Output: ${outputTokens.toLocaleString()} tok | CoT Loop Inflation: ${includeCot ? 'ON' : 'OFF'}`);
console.table(ranked);
console.log('Full interactive calculator (with 200k context cliffs & prompt cache break-even): https://tokenledger.dynonode.com/');
