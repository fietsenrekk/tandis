#!/bin/sh
# Assemble pages from partials. Run from INSIDE tandis/:  sh partials/build.sh
# (running it elsewhere silently produces empty files — same gotcha as bravo-dent)
set -e

BOOKING_URL="https://www.doctena.be/nl/specialiteit/tandarts/praktijk-tandis-2031798#25279"
TEL_HREF="tel:+3238886888"
TEL_TEXT="03 888 68 88"

GLYPH_D=$(cat partials/glyph-d.frag)

build() { # $1 src, $2 out, $3 root prefix
  mkdir -p "$(dirname "$2")"
  awk '
    /<!--NAV-->/    { while ((getline l < "partials/nav.html")    > 0) print l; close("partials/nav.html");    next }
    /<!--STICKY-->/ { while ((getline l < "partials/sticky.html") > 0) print l; close("partials/sticky.html"); next }
    /<!--FOOT-->/   { while ((getline l < "partials/footer.html") > 0) print l; close("partials/footer.html"); next }
    { print }
  ' "$1" \
  | awk '
    /<!--WORDMARK-->/ { while ((getline l < "partials/wordmark-paths.frag") > 0) print l; close("partials/wordmark-paths.frag"); next }
    { print }
  ' \
  | sed -e "s|{{GLYPH_D}}|$GLYPH_D|g" \
        -e "s|{{ROOT}}|$3|g" \
        -e "s|{{BOOKING_URL}}|$BOOKING_URL|g" \
        -e "s|{{TEL_HREF}}|$TEL_HREF|g" \
        -e "s|{{TEL_TEXT}}|$TEL_TEXT|g" \
  > "$2"
}

build partials/src-index.html            index.html                                  ""
build partials/src-behandelingen.html    behandelingen/index.html                    "../"
build partials/src-beh-preventie.html    behandelingen/preventie/index.html          "../../"
build partials/src-beh-vullingen.html    behandelingen/vullingen/index.html          "../../"
build partials/src-beh-wortelkanaal.html behandelingen/wortelkanaalbehandeling/index.html "../../"
build partials/src-beh-orthodontie.html  behandelingen/orthodontie/index.html        "../../"
build partials/src-beh-kroon.html        behandelingen/kroon-en-brugwerk/index.html  "../../"
build partials/src-beh-cosmetisch.html   behandelingen/cosmetische-tandheelkunde/index.html "../../"
build partials/src-praktijk.html         praktijk/index.html                         "../"
build partials/src-team.html             team/index.html                             "../"
build partials/src-eerste-afspraak.html  eerste-afspraak/index.html                  "../"
build partials/src-tarieven.html         tarieven-en-terugbetaling/index.html        "../"
build partials/src-contact.html          contact/index.html                          "../"
build partials/src-faq.html              faq/index.html                              "../"
build partials/src-privacy.html          juridisch/privacy/index.html                "../../"
build partials/src-cookies.html          juridisch/cookies/index.html                "../../"
build partials/src-voorwaarden.html      juridisch/algemene-voorwaarden/index.html   "../../"
build partials/src-404.html              404.html                                    ""

echo "built $(git ls-files -o -c --exclude-standard '*.html' 2>/dev/null | grep -c index || true) pages"
