import { useLocation } from "react-router-dom";
import Seo from "./Seo";

interface RouteMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

/** Metadata for every static route. Dynamic routes set their own <Seo /> in the page. */
const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: "Loomicrafts | Dekoracje z gipsu i świece z wosku pszczelego",
    description:
      "Ręcznie robione dekoracje z gipsu polimerowego i naturalne świece z wosku pszczelego. Stwórz unikatowy klimat w swoim domu z Loomicrafts.",
  },
  "/pages/home": {
    title: "Loomicrafts | Dekoracje z gipsu i świece z wosku pszczelego",
    description:
      "Ręcznie robione dekoracje z gipsu polimerowego i naturalne świece z wosku pszczelego. Stwórz unikatowy klimat w swoim domu z Loomicrafts.",
  },
  "/pages/about": {
    title: "O mnie | Loomicrafts",
    description:
      "Poznaj historię Loomicrafts – pracowni, w której każda podstawka z gipsu i świeca z wosku pszczelego powstaje ręcznie, w małych partiach.",
  },
  "/pages/products": {
    title: "Produkty | Dekoracje z gipsu i świece z wosku pszczelego",
    description:
      "Przeglądaj wszystkie produkty Loomicrafts: podstawki i tacki z gipsu polimerowego oraz naturalne świece z wosku pszczelego.",
  },
  "/pages/blog": {
    title: "Blog | Inspiracje i porady Loomicrafts",
    description:
      "Artykuły o rękodziele, wosku pszczelim i dekorowaniu wnętrz – inspiracje i praktyczne porady od pracowni Loomicrafts.",
  },
  "/pages/custom-order": {
    title: "Zamówienia indywidualne | Loomicrafts",
    description:
      "Zamów dekoracje z gipsu lub świece z wosku pszczelego w indywidualnym kolorze, rozmiarze i zapachu – idealne na prezent lub event.",
  },
  "/pages/faq": {
    title: "Często zadawane pytania | Loomicrafts",
    description:
      "Odpowiedzi na najczęstsze pytania o produkty, wysyłkę, płatności i pielęgnację świec z wosku pszczelego oraz dekoracji z gipsu.",
  },
  "/pages/returns": {
    title: "Zwroty i wymiany | Loomicrafts",
    description:
      "Zasady zwrotów i wymian w Loomicrafts – dowiedz się, jak odesłać zamówienie i w jakim terminie otrzymasz zwrot płatności.",
  },
  "/pages/delivery": {
    title: "Dostawa i płatności | Loomicrafts",
    description:
      "Sprawdź dostępne metody dostawy, czas realizacji zamówienia oraz formy płatności w sklepie Loomicrafts.",
  },
  "/pages/candle-care": {
    title: "Pielęgnacja świec | Loomicrafts",
    description:
      "Jak dbać o świece z wosku pszczelego: przycinanie knota, pierwsze palenie i przechowywanie, by świeca paliła się dłużej i czyściej.",
  },
  "/pages/why-beeswax": {
    title: "Dlaczego wosk pszczeli? | Loomicrafts",
    description:
      "Naturalny wosk pszczeli pali się dłużej, czyściej i pachnie miodem. Poznaj zalety świec z wosku pszczelego i zasady ich pielęgnacji.",
  },
  "/pages/terms": {
    title: "Regulamin | Loomicrafts",
    description:
      "Regulamin sklepu Loomicrafts – warunki zamówień, dostawy, płatności oraz prawa i obowiązki kupującego.",
  },
  "/pages/privacy-policy": {
    title: "Polityka prywatności | Loomicrafts",
    description:
      "Dowiedz się, jakie dane osobowe zbiera Loomicrafts, w jakim celu je przetwarza i jakie prawa Ci przysługują.",
  },
  "/pages/cookie-policy": {
    title: "Polityka cookies | Loomicrafts",
    description:
      "Informacje o plikach cookies używanych w sklepie Loomicrafts oraz o tym, jak zarządzać zgodami w przeglądarce.",
  },
  "/pages/contact": {
    title: "Kontakt | Loomicrafts",
    description:
      "Napisz do pracowni Loomicrafts – pytania o produkty, zamówienia indywidualne i współpracę. Odpowiadamy zwykle w 24 godziny.",
  },
  "/pages/login": {
    title: "Zaloguj się | Loomicrafts",
    description: "Zaloguj się do swojego konta Loomicrafts, aby sprawdzić zamówienia i dane dostawy.",
    noindex: true,
  },
  "/pages/register": {
    title: "Utwórz konto | Loomicrafts",
    description: "Utwórz konto Loomicrafts, aby szybciej składać zamówienia i śledzić ich status.",
    noindex: true,
  },
  "/pages/account": {
    title: "Moje konto | Loomicrafts",
    description: "Zarządzaj swoim kontem i zamówieniami w Loomicrafts.",
    noindex: true,
  },
  "/callback": {
    title: "Logowanie | Loomicrafts",
    description: "Trwa logowanie do konta Loomicrafts.",
    noindex: true,
  },
};

/** Renders default head metadata for the current route; pages may override it. */
export const RouteSeo = () => {
  const { pathname } = useLocation();
  const normalized =
    pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const meta = ROUTE_META[normalized];

  if (!meta) return null;

  return (
    <Seo
      title={meta.title}
      description={meta.description}
      path={normalized === "/" ? "/" : normalized}
      noindex={meta.noindex}
    />
  );
};

export default RouteSeo;
