# ADR-002 — Languages: NL-BE only at launch

Status: **accepted** · 2026-07-23

Single language (nl-BE) at launch. `lang="nl-BE"`, `og:locale=nl_BE`, no hreflang set (a one-language hreflang set is noise).

Why: (1) every existing patient touchpoint (site, Doctena listing, email) is Dutch; (2) EN/FR needs a native-quality medical copy pass the client must commission or approve — shipping machine-grade FR medical copy in Belgium is a liability, not a feature; (3) the IA and head markup are structured so `/en/` and `/fr/` trees + hreflang can be added without touching existing URLs.

Client question logged in CLIENT_ACTIONS: Antwerp is international — an EN tree is likely worth it commercially. Decision deferred, not rejected.
