# HANDOFF — nz-super-pension

- **Status**: `PUBLISHED_V003` (upgraded to `calculator-kit v1.2` / locked `v1.1.0-shell`, pushed to `origin/main`)
- **Version**: `v003`
- **Updated**: `2027-01-01`
- **Shell**: `calculator-kit v1.2` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS; 1 Apr 2026 MSD NZ Super rates across all 6 living situations including both `couple_one_qualifies_partner_not_included` and `couple_one_qualifies_partner_incl` + M/S/SH tax codes)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v003`)
- **Oracles**: `34` independent hand-calculated cases (`tools/oracles/compact.json` -> `tools/oracles/index.json` + `tools/r230-probes.json`)
- **Hard Gates**: All `8/8` gates PASS via `run-all-gates.mjs nz-super-pension` (0 errors, 0 warnings, `overflow: false`)
- **Independent Jury 2.2 Audit**: **98 / 100 PASS** (R1, `0 P0` / `0 P1` / `2 P2`)

## GitHub Publication
- **Repository**: `https://github.com/peterkuo/nz-super-pension` (`main`)
- **Live URL**: `https://peterkuo.github.io/nz-super-pension/`
- **Local Catalog**: Registered via `catalog.mjs --add nz-super-pension`
