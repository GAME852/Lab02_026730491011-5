import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Lab02: 026730491011-5" },
    { name: "description", content: "Welcome to React Lab02 026730491011-5!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
