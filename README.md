# Crumbs

Early version: Crumbs says hi. A rubber duck debugging companion is on the way.

Run it with `npx crumbs-duck`, or install it with `npm install -g crumbs-duck` and type `crumbs`.

## Trying a brand-new version

If your npm config sets `min-release-age` (a supply-chain safety setting), npm won't install a version until it's that many days old. To try the latest release right away, skip the check for a single run:

```sh
npx --min-release-age=0 crumbs-duck
```

This only affects that one command. Your setting stays on for everything else.

## License

Crumbs is released under the [MIT License](LICENSE).
