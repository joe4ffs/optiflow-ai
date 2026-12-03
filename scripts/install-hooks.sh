#!/usr/bin/env bash
# Points git at the repo's .githooks folder so the compliance check runs on every commit.
cd "$(dirname "${BASH_SOURCE[0]}")/.." && git config core.hooksPath .githooks && chmod +x .githooks/* scripts/*.sh 2>/dev/null
echo "Git hooks installed (core.hooksPath=.githooks)."
