# ortaui

Quiet, accessible components for shadcn, built on [Base UI](https://base-ui.com). Soft surfaces, corners from square to pill, and calm motion. Copy the source into your project and make it yours.

The name comes from Lake Orta, a small, still lake in northern Italy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/dashboard-default-dark.png">
  <img alt="A dashboard built with ortaui, default radius" src=".github/assets/dashboard-default-light.png">
</picture>

One radius setting takes every component from pill-shaped to fully square:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/mail-square-dark.png">
  <img alt="A mail app built with ortaui, radius set to zero" src=".github/assets/mail-square-light.png">
</picture>

## Documentation

Visit https://orta.roxxel.me/docs to view the documentation, or try the themes in the [playground](https://orta.roxxel.me/docs/playground).

## Quick start

Add the registry to your `components.json`:

```json
"registries": { "@ortaui": "https://orta.roxxel.me/r/{name}.json" }
```

Then install the style and any components:

```sh
npx shadcn add @ortaui/style
npx shadcn add @ortaui/button @ortaui/select
```

## Contributing

Please read the [contributing guide](./CONTRIBUTING.md).

## License

Licensed under the [MIT license](./LICENSE).
