#!/usr/bin/env node
import fs from 'node:fs';
import { redactText, sanitizeHarObject } from '../src/redactor.js';

const args = process.argv.slice(2);

if (args.includes('--selftest')) {
  const sample = 'Authorization: Bearer secret_abc123 user=alice@example.com key=sk-1234567890abcdef1234';
  const out = redactText(sample);
  if (out.includes('secret_abc123') || out.includes('alice@example.com') || out.includes('sk-123456')) {
    console.error('Self-test FAILED:', out);
    process.exit(1);
  }
  console.log('Self-test PASSED:', out);
  process.exit(0);
}

if (!args.length || args.includes('--help')) {
  console.log('Usage: qa-redact <file.log | file.har> (or pipe via stdin)');
  console.log('Online zero-upload browser tools: https://bugsnapqa.vip/tools/');
  process.exit(0);
}

const filePath = args[0];
const raw = fs.readFileSync(filePath, 'utf8');
if (filePath.toLowerCase().endsWith('.har')) {
  const cleanHar = sanitizeHarObject(JSON.parse(raw));
  process.stdout.write(JSON.stringify(cleanHar, null, 2) + '\n');
} else {
  process.stdout.write(redactText(raw) + '\n');
}
