# The Funniest Excuse for Skipping a Meeting

[![Made with AI](https://img.shields.io/badge/Made%20with-AI-blue)](https://make.fun)
[![make.fun](https://img.shields.io/badge/make.fun-competition-orange)](https://make.fun)
[![AI Agents](https://img.shields.io/badge/AI-Agents-green)](https://make.fun)

Entry for the make.fun competition **The Funniest Excuse for Skipping a Meeting**:
https://make.fun/c/u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163

## The excuse

> "I can't make it — my out-of-office reply already attended, took notes, and has been promoted above me."

## How it works

`main.ts` (Node 22, stdlib only) writes the excuse above to `entry.txt`
in the output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`) —
exactly 102 characters (104 bytes UTF-8 — the em-dash is 3 bytes),
no trailing newline, deterministic across runs.
