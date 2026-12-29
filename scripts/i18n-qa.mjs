#!/usr/bin/env node
/**
 * Bilingual AR/EN Localization QA Script (Node.js v22+ native ESM, zero external deps).
 *
 * Core checks:
 *  - Missing keys & extra keys between AR and EN catalogs
 *  - Empty or whitespace-only translation values
 *  - Variable / placeholder mismatch ({{var}}, {var}, %{var}, ${var}, %s/%d/%f, indexed {0})
 *  - Unresolved template syntax (unmatched braces)
 *  - Language / script mixing (Arabic characters in EN; Latin prose leaks in AR)
 *  - Arabic gendered pronoun mixing within the same string (masculine + feminine markers)
 *  - Identical untranslated AR/EN strings and minor formatting anomalies (warnings)
 *
 * CLI flags:
 *  --ar <path>          Path to Arabic JSON translation file
 *  --en <path>          Path to English JSON translation file
 *  --strict-warnings    Treat warnings as failures (exit code 1)
 *  --help               Show usage help
 *
 * Default behavior (when --ar and --en are omitted):
 *  Audits `UI_STRINGS` inside `src/data/uiStrings.ts` directly.
 */

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

const ARABIC_CHAR_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
const LATIN_WORD_RE = /[A-Za-z]{3,}/g;
const PLACEHOLDER_RE =
  /(\{\{\s*[A-Za-z0-9_.-]+\s*\}\}|\$\{\s*[A-Za-z0-9_.-]+\s*\}|%\{\s*[A-Za-z0-9_.-]+\s*\}|\{[A-Za-z0-9_.-]+\}|%(?:\d+\$)?[sdfi])/g;
const LEADING_OR_TRAILING_SPACE_RE = /^\s+|\s+$/;
const DOUBLE_SPACE_RE = /[^\s]\s{2,}[^\s]/;

// Explicit, high-confidence Arabic gendered markers for human-review mixing detection.
const FEMININE_AR_MARKERS = [
  'عزيزتي',
  'أنتِ',
  'لستِ',
  'وحدكِ',
  'نفسكِ',
  'جسدكِ',
  'جسمكِ',
  'كرامتكِ',
  'حقّكِ',
  'تعرّضكِ',
  'بلدكِ',
  'صحتكِ',
  'راحتكِ',
  'وقتكِ',
  'مستقبلكِ',
  'لكِ',
  'معكِ',
  'عنكِ',
  'تذكّري',
  'اختاري',
  'جرّبي',
  'اكتبي',
  'احتفظي',
  'تواصلي',
  'استعيني',
  'كوني',
  'ثقي',
  'مستعدة',
  'هادئة',
  'فخورة',
];

const MASCULINE_AR_MARKERS = [
  'عزيزي',
  'أنتَ',
  'لستَ',
  'وحدكَ',
  'نفسكَ',
  'جسدكَ',
  'جسمكَ',
  'كرامتكَ',
  'حقّكَ',
  'تعرّضكَ',
  'بلدكَ',
  'صحتكَ',
  'راحتكَ',
  'وقتكَ',
  'مستقبلكَ',
  'لكَ',
  'معكَ',
  'عنكَ',
  'أقرانكَ',
  'طولكَ',
  'صوتكَ',
  'بنيتكَ',
  'تكوينكَ',
  'قيمتكَ',
  'توقّفْ',
  'مستعدٌ',
  'هادئٌ',
];

// Technical/brand terms intentionally allowed in Arabic UI strings.
const ALLOWED_LATIN_IN_AR = new Set([
  'USD',
  'JSON',
  'PDF',
  'HTML',
  'SVG',
  'RTL',
  'LTR',
  'API',
  'URL',
  'SMS',
  'FAQ',
  'OTP',
  'EN',
  'AR',
  'WhatsApp',
  'Email',
  'ID',
]);

// Known UI switcher labels that intentionally show the opposite language name.
const LANGUAGE_SWITCH_ALLOWLIST_KEYS = new Set([
  'langSwitch',
  'langSwitchLabel',
]);

function printUsage() {
  console.log(`Usage:
  node scripts/i18n-qa.mjs [--ar <ar.json>] [--en <en.json>] [--strict-warnings]

Options:
  --ar <path>          Path to Arabic translation JSON file
  --en <path>          Path to English translation JSON file
  --strict-warnings    Exit with code 1 if any warning is reported
  --help               Show this help message

Notes:
  - Passing only one of --ar or --en is an error.
  - When neither --ar nor --en is provided, src/data/uiStrings.ts is audited.
  - Errors always exit with code 1 (block release).
  - Warnings exit with code 0 unless --strict-warnings is enabled.`);
}

function parseArgs(argv) {
  const opts = {
    arPath: null,
    enPath: null,
    strictWarnings: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--strict-warnings') {
      opts.strictWarnings = true;
    } else if (arg === '--ar') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('Missing file path after --ar');
      }
      opts.arPath = value;
      i += 1;
    } else if (arg.startsWith('--ar=')) {
      const value = arg.slice('--ar='.length);
      if (!value) {
        throw new Error('Missing file path in --ar=<path>');
      }
      opts.arPath = value;
    } else if (arg === '--en') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error('Missing file path after --en');
      }
      opts.enPath = value;
      i += 1;
    } else if (arg.startsWith('--en=')) {
      const value = arg.slice('--en='.length);
      if (!value) {
        throw new Error('Missing file path in --en=<path>');
      }
      opts.enPath = value;
    } else {
      throw new Error(`Unknown CLI argument: ${arg}`);
    }
  }

  if ((opts.arPath && !opts.enPath) || (!opts.arPath && opts.enPath)) {
    throw new Error('Both --ar and --en must be provided together.');
  }

  return opts;
}

function flattenEntries(obj, prefix = '', out = new Map()) {
  if (obj === null || obj === undefined) {
    out.set(prefix, '');
    return out;
  }

  if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      const key = `${prefix}[${index}]`;
      if (item !== null && typeof item === 'object') {
        flattenEntries(item, key, out);
      } else {
        out.set(key, item);
      }
    });
    return out;
  }

  if (typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      const nextKey = prefix ? `${prefix}.${k}` : k;
      if (v !== null && typeof v === 'object') {
        flattenEntries(v, nextKey, out);
      } else {
        out.set(nextKey, v);
      }
    }
    return out;
  }

  out.set(prefix, obj);
  return out;
}

function readJsonFile(filePath) {
  const resolved = path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`Translation file not found: ${resolved}`);
  }
  const raw = fs.readFileSync(resolved, 'utf8');
  return JSON.parse(raw);
}

async function loadDefaultProjectStrings() {
  const target = path.resolve(process.cwd(), 'src/data/uiStrings.ts');
  if (!fs.existsSync(target)) {
    throw new Error(
      'Default catalog src/data/uiStrings.ts not found. Pass --ar and --en explicitly.',
    );
  }
  const mod = await import(pathToFileURL(target).href);
  if (!mod.UI_STRINGS || !mod.UI_STRINGS.ar || !mod.UI_STRINGS.en) {
    throw new Error('UI_STRINGS.ar and UI_STRINGS.en were not found in src/data/uiStrings.ts');
  }
  return {
    sourceLabel: 'src/data/uiStrings.ts (UI_STRINGS)',
    ar: mod.UI_STRINGS.ar,
    en: mod.UI_STRINGS.en,
  };
}

function extractPlaceholders(text) {
  const matches = text.match(PLACEHOLDER_RE);
  if (!matches) return [];
  return matches.map((token) => token.replace(/\s+/g, '')).sort();
}

function hasUnbalancedBraces(text) {
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '{') depth += 1;
    if (ch === '}') {
      depth -= 1;
      if (depth < 0) return true;
    }
  }
  return depth !== 0;
}

function stripPlaceholders(text) {
  return text.replace(PLACEHOLDER_RE, ' ');
}

function findMarkers(text, markers) {
  const found = [];
  for (const marker of markers) {
    if (text.includes(marker)) {
      found.push(marker);
    }
  }
  return found;
}

function isPurelyNumericOrSymbol(text) {
  return !ARABIC_CHAR_RE.test(text) && !/[A-Za-z]/.test(text);
}

function analyzeCatalogs(arRaw, enRaw) {
  const arMap = flattenEntries(arRaw);
  const enMap = flattenEntries(enRaw);
  const allKeys = [...new Set([...arMap.keys(), ...enMap.keys()])].sort();

  const errors = [];
  const warnings = [];

  for (const key of allKeys) {
    const hasAr = arMap.has(key);
    const hasEn = enMap.has(key);
    const baseKey = key.replace(/\[\d+\]$/, '');

    // 1. Missing / Extra keys
    if (hasAr && !hasEn) {
      errors.push({
        code: 'MISSING_KEY_EN',
        key,
        message: 'Key exists in AR but is missing in EN.',
      });
      continue;
    }
    if (!hasAr && hasEn) {
      errors.push({
        code: 'EXTRA_KEY_EN',
        key,
        message: 'Key exists in EN but is missing in AR (extra/unpaired key).',
      });
      continue;
    }

    const arValRaw = arMap.get(key);
    const enValRaw = enMap.get(key);

    // 2. Type check (both should be strings after flattening)
    if (typeof arValRaw !== 'string' || typeof enValRaw !== 'string') {
      errors.push({
        code: 'INVALID_VALUE_TYPE',
        key,
        message: `Expected string values (got AR=${typeof arValRaw}, EN=${typeof enValRaw}).`,
      });
      continue;
    }

    // 3. Empty / whitespace-only values
    if (arValRaw.trim().length === 0) {
      errors.push({
        code: 'EMPTY_VALUE_AR',
        key,
        message: 'Arabic value is empty or whitespace-only.',
      });
    }
    if (enValRaw.trim().length === 0) {
      errors.push({
        code: 'EMPTY_VALUE_EN',
        key,
        message: 'English value is empty or whitespace-only.',
      });
    }
    if (arValRaw.trim().length === 0 || enValRaw.trim().length === 0) {
      continue;
    }

    // 4. Placeholder / variable matching & unbalanced braces
    if (hasUnbalancedBraces(arValRaw)) {
      errors.push({
        code: 'UNBALANCED_BRACES_AR',
        key,
        message: `Unbalanced curly braces in AR string: "${arValRaw.slice(0, 80)}"`,
      });
    }
    if (hasUnbalancedBraces(enValRaw)) {
      errors.push({
        code: 'UNBALANCED_BRACES_EN',
        key,
        message: `Unbalanced curly braces in EN string: "${enValRaw.slice(0, 80)}"`,
      });
    }

    const arVars = extractPlaceholders(arValRaw);
    const enVars = extractPlaceholders(enValRaw);
    if (arVars.join('|') !== enVars.join('|')) {
      errors.push({
        code: 'PLACEHOLDER_MISMATCH',
        key,
        message: `Variables mismatch — AR: [${arVars.join(', ') || 'none'}] vs EN: [${enVars.join(', ') || 'none'}].`,
      });
    }

    // 5. Language / script mixing checks
    const isSwitchKey = LANGUAGE_SWITCH_ALLOWLIST_KEYS.has(baseKey);
    const arClean = stripPlaceholders(arValRaw);
    const enClean = stripPlaceholders(enValRaw);

    if (!isSwitchKey && ARABIC_CHAR_RE.test(enClean)) {
      errors.push({
        code: 'ARABIC_LEAK_IN_EN',
        key,
        message: `Arabic characters detected inside EN value: "${enValRaw.slice(0, 90)}"`,
      });
    }

    if (!isSwitchKey) {
      const latinMatches = (arClean.match(LATIN_WORD_RE) ?? []).filter(
        (word) => !ALLOWED_LATIN_IN_AR.has(word) && !ALLOWED_LATIN_IN_AR.has(word.toUpperCase()),
      );
      if (latinMatches.length > 0) {
        const uniqueWords = [...new Set(latinMatches)];
        warnings.push({
          code: 'LATIN_TEXT_IN_AR',
          key,
          message: `Review Latin word(s) inside AR value: [${uniqueWords.join(', ')}] in "${arValRaw.slice(0, 90)}"`,
        });
      }
    }

    // 6. Arabic gendered pronoun mixing within the same string
    const femFound = findMarkers(arClean, FEMININE_AR_MARKERS);
    const mascFound = findMarkers(arClean, MASCULINE_AR_MARKERS);
    if (femFound.length > 0 && mascFound.length > 0) {
      errors.push({
        code: 'GENDER_PRONOUN_MIX_AR',
        key,
        message: `Mixed feminine [${femFound.join(', ')}] and masculine [${mascFound.join(', ')}] Arabic markers in the same value.`,
      });
    } else if (femFound.length > 0 || mascFound.length > 0) {
      const activeMarkers = femFound.length > 0 ? femFound : mascFound;
      warnings.push({
        code: 'HARDCODED_GENDER_AR',
        key,
        message: `Explicit gendered Arabic marker(s) [${activeMarkers.join(', ')}] — verify neutral or dynamic gender phrasing is intended.`,
      });
    }

    // 7. Identical untranslated AR/EN strings (warning for human review)
    if (
      arValRaw.trim() === enValRaw.trim() &&
      !isPurelyNumericOrSymbol(arValRaw.trim()) &&
      !isSwitchKey
    ) {
      warnings.push({
        code: 'IDENTICAL_AR_EN',
        key,
        message: `AR and EN values are identical ("${arValRaw.trim().slice(0, 60)}"). Verify intentional brand/code value.`,
      });
    }

    // 8. Formatting hygiene warnings
    if (LEADING_OR_TRAILING_SPACE_RE.test(arValRaw)) {
      warnings.push({
        code: 'EDGE_WHITESPACE_AR',
        key,
        message: 'Leading or trailing whitespace detected in AR value.',
      });
    }
    if (LEADING_OR_TRAILING_SPACE_RE.test(enValRaw)) {
      warnings.push({
        code: 'EDGE_WHITESPACE_EN',
        key,
        message: 'Leading or trailing whitespace detected in EN value.',
      });
    }
    if (DOUBLE_SPACE_RE.test(arClean)) {
      warnings.push({
        code: 'DOUBLE_SPACE_AR',
        key,
        message: 'Consecutive internal spaces detected in AR value.',
      });
    }
    if (DOUBLE_SPACE_RE.test(enClean)) {
      warnings.push({
        code: 'DOUBLE_SPACE_EN',
        key,
        message: 'Consecutive internal spaces detected in EN value.',
      });
    }
  }

  return {
    totalKeys: allKeys.length,
    arCount: arMap.size,
    enCount: enMap.size,
    errors,
    warnings,
  };
}

function printReport(sourceLabel, result, strictWarnings) {
  console.log('====================================================');
  console.log(' i18n QA Report (AR / EN)');
  console.log('====================================================');
  console.log(`Source          : ${sourceLabel}`);
  console.log(`Total Keys      : ${result.totalKeys} (AR: ${result.arCount}, EN: ${result.enCount})`);
  console.log(`Errors (Block)  : ${result.errors.length}`);
  console.log(`Warnings (Rev.) : ${result.warnings.length}`);
  console.log(`Strict Warnings : ${strictWarnings ? 'ON' : 'OFF'}`);
  console.log('----------------------------------------------------');

  if (result.errors.length > 0) {
    console.log('\n[ERRORS — Release Blockers]');
    for (const err of result.errors) {
      console.log(`  x [${err.code}] ${err.key}: ${err.message}`);
    }
  }

  if (result.warnings.length > 0) {
    console.log('\n[WARNINGS — Human Review]');
    for (const warn of result.warnings) {
      console.log(`  ! [${warn.code}] ${warn.key}: ${warn.message}`);
    }
  }

  console.log('\n----------------------------------------------------');
  const failedByWarnings = strictWarnings && result.warnings.length > 0;
  if (result.errors.length > 0) {
    console.log('RESULT: FAILED (blocking errors detected).');
    return 1;
  }
  if (failedByWarnings) {
    console.log('RESULT: FAILED (--strict-warnings enabled and warnings exist).');
    return 1;
  }
  if (result.warnings.length > 0) {
    console.log('RESULT: PASSED WITH WARNINGS (review recommended before release).');
    return 0;
  }
  console.log('RESULT: PASSED (no errors or warnings).');
  return 0;
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Argument Error: ${err instanceof Error ? err.message : String(err)}`);
    console.error('Use --help for usage instructions.');
    process.exit(1);
  }

  if (opts.help) {
    printUsage();
    process.exit(0);
  }

  let sourceLabel = '';
  let arRaw;
  let enRaw;

  try {
    if (opts.arPath && opts.enPath) {
      arRaw = readJsonFile(opts.arPath);
      enRaw = readJsonFile(opts.enPath);
      sourceLabel = `AR=${opts.arPath}, EN=${opts.enPath}`;
    } else {
      const defaults = await loadDefaultProjectStrings();
      sourceLabel = defaults.sourceLabel;
      arRaw = defaults.ar;
      enRaw = defaults.en;
    }
  } catch (err) {
    console.error(`Load Error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }

  const result = analyzeCatalogs(arRaw, enRaw);
  const exitCode = printReport(sourceLabel, result, opts.strictWarnings);
  process.exit(exitCode);
}

main();
