export const site = {
  name: "Guilhas Carnes & Assados",
  shortName: "Guilhas",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  description:
    "Demonstração de açougue online. Explore os cortes e simule um pedido sem cobrança.",

  city: "Caxias do Sul",
  state: "RS",

  credit: { label: "G9 CODE", url: "https://g9code.com.br" },
} as const;
