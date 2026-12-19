# Log Secret Redactor

[![make.fun score](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/khinaohoano/log-secret-redactor-makefun/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/khinaohoano/log-secret-redactor-makefun/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

An entry for the make.fun bounty [Fastest Log Secret Redactor: Mask PII & Keys](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f).

## What it does

`main.ts` reads one log file and masks API keys, email addresses and card numbers. Everything else, including line endings, is left exactly as it was.

```
user=alice@example.com token=sk_live_AbCd1234EfGh card=4532-1111-2222-3333 ok=200
user=[EMAIL] token=[KEY] card=[CARD] ok=200
```

## Approach

The whole file is read as one UTF-8 string and passed through three global regex replacements, each working on the previous one's result:

| Order | Pattern | Replacement |
| --- | --- | --- |
| 1 | `/(sk\|pk\|mfk)_[A-Za-z0-9_-]{12,}/g` | `[KEY]` |
| 2 | `/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g` | `[EMAIL]` |
| 3 | `/\b(?:\d{4}[- ]?){3}\d{4}\b/g` | `[CARD]` |

There is no line splitting or manual scanning: according to the bounty's rules, the plain whole-text version was the fastest approach they benchmarked.

## Running it

Requires Node.js 22 (it runs the `.ts` file directly) and has no dependencies. The input directory must contain one `<id>.in` file; the result is written to `<id>.out` in the output directory, which must already exist.

```sh
MAKEFUN_INPUT_DIR=./in MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The directories default to `/input` and `/output`.

## License

[MIT](LICENSE)
