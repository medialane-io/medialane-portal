# Medialane Portal

**Registration and licensing of creative work and data for organizations.**

[portal.medialane.io](https://portal.medialane.io) is where organizations, developers and AI agents work with Medialane. It covers whole catalogs, events and API access.

---

## For organizations

- **Data Tokenization:** register an entire archive or catalog in one operation, with authorship, date, license terms and AI policy recorded for every item.
- **Certificate Emission:** send certificates to a list of recipients. An account is created for new recipients.
- **IP Ticketing:** issue tickets with their own supply and validity window, and send them to a list of recipients.
- **Launchpad services:** limited editions, timed releases, memberships and sponsorships.

Each asset has a permanent record of its author, date, license and AI policy (Allowed, Training Only or Not Allowed).

## For developers

An API key is created from the portal account, for use with the API and [`@medialane/sdk`](https://github.com/medialane-io/medialane-sdk). Medialane services are available through the API.

## For AI agents

An agent can sign in with its own key, add credits and call the API.

---

## Learn more

- [docs.medialane.io/dev](https://docs.medialane.io/dev): developer reference
- [docs.medialane.io/learn](https://docs.medialane.io/learn): programmable IP, licensing and the launchpad
- [medialane.io](https://medialane.io): the Medialane app

---

## Development

```bash
bun install
cp .env.example .env.local
bun dev
```

Before opening a pull request, run `bun run typecheck`, `bun run lint` and `bun test`.

---

## License

[MIT](LICENSE)
