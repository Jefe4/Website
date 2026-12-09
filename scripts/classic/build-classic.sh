#!/bin/zsh
# Addendum 13 section 2: rebuild the Classic copy from the local tag and place it in public/classic/.
# Needs the tag classic-2026-12-09 (c840e43, the commit live on 2026-12-09). No new packages: node_modules is an APFS clone.
set -e
REPO=${0:A:h:h:h}; TAG=classic-2026-12-09; WT=/tmp/classic-build
cd $REPO
git worktree remove --force $WT 2>/dev/null || true
git worktree add -q --detach $WT $TAG
cp -cR $REPO/node_modules $WT/node_modules
cd $WT && git apply $REPO/scripts/classic/classic.patch
VERCEL_ENV=production VERCEL_GIT_COMMIT_REF=main npm run build
node $REPO/scripts/classic/rewrite-classic.mjs $WT/out
rm -rf $REPO/public/classic && mkdir -p $REPO/public/classic && cp -R $WT/out/. $REPO/public/classic/
cd $REPO && git worktree remove --force $WT
echo "Classic copy written to public/classic/"
