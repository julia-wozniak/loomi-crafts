import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/Seo";
import { CollectionsShowcase } from "@/components/catalog/CollectionsShowcase";

const Collections = () => (
  <Layout>
    <Seo
      title="Sklep – świece z wosku pszczelego i dekoracje z gipsu | Loomi Crafts"
      description="Świece ze 100% wosku pszczelego oraz podstawki, tacki i figurki z gipsu polimerowego, robione ręcznie w małych partiach."
      path="/pages/collections"
    />
    <CollectionsShowcase />
  </Layout>
);

export default Collections;
