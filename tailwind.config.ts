import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { colors: { cream:"#F7F1E7", sand:"#D8C5AC", rose:"#D9A9AE", champagne:"#C6A574", sage:"#B2BDA5", bronze:"#806147", ink:"#392F29" }, fontFamily: { serif:["Georgia","serif"], sans:["Arial","sans-serif"] } } }, plugins: [] } satisfies Config;
