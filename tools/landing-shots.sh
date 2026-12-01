#!/usr/bin/env bash
# Landing screenshots, as webp in landing/shots/: the real app at 2x with the sign in example open (for the share
# image, brand/og.html) and a live Describe run in light and dark (for the landing).
# Needs a built dist/ served on :8765 (cd dist && python3 -m http.server 8765), the shot tool from the mobbin
# skill compiled at $SHOT, and cwebp. Usage: SHOT=/path/to/shot tools/landing-shots.sh [slug...]
set -euo pipefail
cd "$(dirname "$0")/.."
: "${SHOT:?set SHOT to the compiled shot tool}"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
mkdir -p landing/shots
slugs="${*:-sign-in describe}"
node scripts/shot-links.mjs http://localhost:8765/app/ | while read -r slug url; do
  case " $slugs " in *" $slug "*) ;; *) continue ;; esac
  for mode in light dark; do
    [ "$slug" = sign-in ] && [ "$mode" = dark ] && continue # sign-in feeds the share image, light only
    dark=0; [ "$mode" = dark ] && dark=1
    SHOT_SCALE=2 SHOT_JS="try{localStorage.setItem('wiretext-tour-seen','1')}catch(e){}" \
      "$SHOT" "$url" "$tmp/$slug-$mode" 1440 820 "$dark" 1 >/dev/null
    cwebp -quiet -q 82 "$tmp/$slug-$mode-0.png" -o "landing/shots/$slug-$mode.webp"
    echo "landing/shots/$slug-$mode.webp"
  done
done
# Describe needs the live API, so it runs against the site: open Describe, type, send, shoot once it has drawn.
case " $slugs " in *" describe "*)
  js="try{localStorage.setItem('wiretext-tour-seen','1')}catch(e){}
addEventListener('load',function(){setTimeout(function(){var b=[].find.call(document.querySelectorAll('button'),function(x){return x.textContent.trim()==='Describe'});if(b)b.click();setTimeout(function(){var t=document.getElementById('chat-input');if(!t)return;Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(t,'A settings screen with notifications, dark mode, a language menu and a sign out button');t.dispatchEvent(new Event('input',{bubbles:true}));setTimeout(function(){t.closest('form').requestSubmit()},300)},700)},1200)})"
  for mode in light dark; do
    dark=0; [ "$mode" = dark ] && dark=1
    SHOT_WAIT=30 SHOT_SCALE=2 SHOT_JS="$js" "$SHOT" "${SITE:-https://davey.jaybulb.com}/app/" "$tmp/describe-$mode" 1440 820 "$dark" 1 >/dev/null
    cwebp -quiet -q 82 "$tmp/describe-$mode-0.png" -o "landing/shots/describe-$mode.webp"
    echo "landing/shots/describe-$mode.webp"
  done ;;
esac
