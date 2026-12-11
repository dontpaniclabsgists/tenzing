#!/usr/bin/env bash
# Downloads the original images from the live WordPress site into public/images.
# Run once from the project root: npm run fetch-assets
# Safe to run again: files that already exist are skipped.
set -euo pipefail

BASE="https://tenzing.team/wp-content/uploads"
DEST="$(cd "$(dirname "$0")/.." && pwd)/public/images"
mkdir -p "$DEST"

# remote path | local file name
FILES=(
  "2020/08/tenzing-logo-full-color.png|tenzing-logo-full-color.png"
  "2020/10/tenzing-logo-white.png|tenzing-logo-white.png"
  "2020/09/laptop_500.jpg|laptop_500.jpg"
  "2020/09/alignment_icon_200.png|alignment_icon_200.png"
  "2020/09/quantify_icon_100.png|quantify_icon_100.png"
  "2020/09/objective_icon_100.png|objective_icon_100.png"
  "2020/09/trust_icon_100.png|trust_icon_100.png"
  "2022/11/strategic_roadmap_2022.png|strategic_roadmap_2022.png"
  "2022/11/impact_of_change_board_2022.png|impact_of_change_board_2022.png"
  "2022/11/planning_board_2022.png|planning_board_2022.png"
  "2022/11/what_if_2022.png|what_if_2022.png"
  "2021/07/tenzing-comparison-matrix-2021.png|tenzing-comparison-matrix-2021.png"
  "2020/01/dontpaniclabslogo.png|dontpaniclabslogo.png"
  "2021/02/Twitter_Social_Icon_Circle_Color-150x150.png|twitter-icon.png"
  "2021/03/LI_bug.png|linkedin-icon.png"
  "2020/10/Tenzing-Hero-Image-1sm-100120-4t.jpg|Tenzing-Hero-Image-1sm-100120-4t.jpg"
  "2020/10/Tenzing-Hero-Image-2sm-100820-1t.jpg|Tenzing-Hero-Image-2sm-100820-1t.jpg"
  "2020/10/Tenzing-Hero-Image-3sm-101320-1t.jpg|Tenzing-Hero-Image-3sm-101320-1t.jpg"
  "2020/10/Tenzing-Hero-Image-1sm-100120-featured.jpg|og-tenzing.jpg"
  "2020/08/cropped-favicon-082020-32x32.png|favicon-32.png"
  "2020/08/cropped-favicon-082020-192x192.png|favicon-192.png"
  "2020/08/cropped-favicon-082020-180x180.png|apple-touch-icon.png"
)

for entry in "${FILES[@]}"; do
  remote="${entry%%|*}"
  local_name="${entry##*|}"
  if [[ -s "$DEST/$local_name" ]]; then
    echo "skip  $local_name"
    continue
  fi
  echo "get   $local_name"
  curl -fsSL "$BASE/$remote" -o "$DEST/$local_name"
done

echo "Done. Images are in public/images."
