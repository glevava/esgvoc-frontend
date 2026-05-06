# ESGF-VOCAB-FRONTEND

This is the source for the Frontend to ESGF-VOCAB.
It is written in VueJS using [Nuxt](https://nuxt.com/) and [Vuetify](https://vuetifyjs.com/). The UI follows the design described in [Figma](https://www.figma.com/design/6U7QzFgin3bMjTw7ZZnJKz/ES_VOCAB).

The prod instance is deployed at https://esgvoc.ipsl.fr/.

This app uses an API deployed at https://esgvoc.ipsl.fr/api/v1/docs. You can find its source [here](https://github.com/ESPRI-Mod/esgf-vocab-backend).

## Setup

Make sure to install dependencies:

```bash
npm ci
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

Locally preview production build:

```bash
npm run preview
```

## Building and running using docker

Build docker image:

```bash
docker build -t es-vocab-app .
```

Start a disposable container:

```bash
docker run --rm -p3000:3000 es-vocab-app
```

## Configuration

This app can be configured using env variables. For now only the api URL can be configured.

More information at https://nuxt.com/docs/guide/going-further/runtime-config

Example:

```sh
NUXT_API_URL="url" npm run dev/preview
```


## Developer documentation

Before participating, thank you for reading this [developer documentation](./docs/developer-doc.md)
