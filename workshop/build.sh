#!/bin/sh
# Makes every figure of the book again from its source, into figures/. Node 22 or later, and nothing to install.
set -e
cd "$(dirname "$0")/.."
for f in workshop/book/figures/*.js; do node workshop/figkit/make.mjs "$f" figures; done
