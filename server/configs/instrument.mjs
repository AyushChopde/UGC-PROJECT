import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "https://36e7da87a552e90b6d8037f74e7d93bd@o4512544105824256.ingest.us.sentry.io/4512544117293056",
  sendDefaultPii: true,
});
