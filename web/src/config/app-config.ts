import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "AntiFox",
  version: packageJson.version,
  copyright: `© ${currentYear}, AntiFox.`,
  meta: {
    title: "AntiFox — Consola de pruebas de penetración autónomas",
    description: "Plataforma de pruebas de penetración autónomas impulsada por IA",
  },
};
