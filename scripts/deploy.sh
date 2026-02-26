#!/bin/bash
set -e

BUCKET="${S3_BUCKET:-your-bucket-name}"
REGION="${AWS_REGION:-us-east-1}"
DISTRIBUTION_ID="${CLOUDFRONT_DISTRIBUTION_ID:-}"

echo "Building..."
npm run build

echo "Deploying to s3://$BUCKET"

# --------------------------------------------------------------------------
# KEY FIX: Use "aws s3 cp --recursive" instead of "aws s3 sync" for HTML.
#
# "s3 sync" skips files whose size/timestamp haven't changed, which means
# the --cache-control metadata never gets updated on those skipped files.
# "s3 cp" always uploads, guaranteeing the metadata is set correctly.
#
# For hashed assets (_next/static), sync is fine because the filenames
# change when content changes — cache-control: immutable is safe.
# --------------------------------------------------------------------------

# 1. Sync hashed static assets with immutable cache (safe — filenames are content-hashed)
echo "Uploading hashed static assets..."
aws s3 sync out/_next/static "s3://$BUCKET/_next/static" \
  --region "$REGION" \
  --cache-control "public, max-age=31536000, immutable" \
  --delete

# 2. Upload HTML files with no-cache — ALWAYS upload, never skip
#    Using "cp" ensures metadata is always set, even if the file size hasn't changed.
echo "Uploading HTML files..."
aws s3 cp out/ "s3://$BUCKET/" \
  --region "$REGION" \
  --recursive \
  --exclude "*" \
  --include "*.html" \
  --cache-control "no-cache, no-store, must-revalidate" \
  --content-type "text/html"

# 3. Force-upload PDFs with no-cache — ALWAYS upload, never skip
#    Same reason as HTML: same filename + different content = sync would skip it.
echo "Uploading PDFs..."
aws s3 cp out/ "s3://$BUCKET/" \
  --region "$REGION" \
  --recursive \
  --exclude "*" \
  --include "*.pdf" \
  --cache-control "no-cache, no-store, must-revalidate" \
  --content-type "application/pdf"

# 4. Upload everything else (images, fonts, etc.) with a 1-day cache
echo "Uploading other assets..."
aws s3 sync out "s3://$BUCKET" \
  --region "$REGION" \
  --exclude "_next/static/*" \
  --exclude "*.html" \
  --exclude "*.pdf" \
  --cache-control "public, max-age=86400" \
  --delete

# 5. Clean up orphaned files from S3 that no longer exist locally.
#    Run a full sync with --delete (dry-run-safe) to catch anything leftover.
#    The --size-only flag prevents re-uploading files just because of timestamp diffs.
echo "Cleaning up orphaned files..."
aws s3 sync out "s3://$BUCKET" \
  --region "$REGION" \
  --exclude "_next/static/*" \
  --exclude "*.html" \
  --exclude "*.pdf" \
  --size-only \
  --delete

# 6. Invalidate CloudFront cache (if a distribution ID is configured)
if [ -n "$DISTRIBUTION_ID" ]; then
  echo "Invalidating CloudFront cache..."
  aws cloudfront create-invalidation \
    --distribution-id "$DISTRIBUTION_ID" \
    --paths "/*" \
    --region "$REGION"
  echo "CloudFront invalidation initiated."
else
  echo "No CLOUDFRONT_DISTRIBUTION_ID set — skipping CloudFront invalidation."
  echo "If you use CloudFront, set this env var or visitors will see stale content."
fi

echo "Deploy complete."
