import {
  withNativeFederation,
  fromPackageJson,
} from "@angular-architects/native-federation/config";

export default withNativeFederation({
  name: "appointments",

  exposes: {
    // "./Component": "./apps/appointments/src/app/app.ts",
    "./Routes": "./apps/appointments/src/app/appointments.routes.ts",
  },

  //shareScope: autoShareScope({level: 'minor'}),

  shared: {
    ...fromPackageJson({
      singleton: true,
      strictVersion: true,
      requiredVersion: "auto",
    })
      .patch(["@angular/*"], { includeSecondaries: { keepAll: true } })
      .get(),
    "@medipulse/auth": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "auto",
    },
    "@medipulse/ui": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "auto",
    },
    "@medipulse/events": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "auto",
    },
  },

  //sharedMappings: mappingsFromWorkspace({ singleton: true }).filter(['@my-org/*']).get(),

  skip: ["rxjs/ajax", "rxjs/fetch", "rxjs/testing", "rxjs/webSocket"],

  // Please read our docs about configuring native federation:
  // https://native-federation.com/docs/v4/angular-adapter/configuration/

  features: {
    denseChunking: true,
    denseExternals: true,
    strictImports: false,
  },
});
