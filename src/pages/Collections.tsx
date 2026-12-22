import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/Seo";
import { CollectionsShowcase } from "@/components/catalog/CollectionsShowcase";

const Collections = () => (
  <Layout>
    <Seo
      title="Kolekcje – świece z wosku pszczelego i dekoracje z gipsu | Loomi Crafts"
      description="Poznaj dekoracje z gipsu polimerowego i świece ze 100% wosku pszczelego, które własnoręcznie tworzę z pasją do pięknych wnętrz."
      path="/pages/collections"
    />

    <section className="section-padding bg-cream pb-10">
      <div className="luxury-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-6 block text-sm font-medium uppercase tracking-[0.2em] text-gold">
            Tworzone przeze mnie z pasją
          </span>
          <h1 className="heading-display mb-6 text-foreground">Kolekcje Loomi Crafts</h1>
          <p className="text-elegant">
            Świece ze 100% wosku pszczelego i dekoracje z gipsu polimerowego tworzę ręcznie, w małych
            partiach. Chcę, aby dawały Ci radość i pomagały stworzyć wnętrze, w którym dobrze się czujesz.
          </p>
        </div>
      </div>
    </section>

    <CollectionsShowcase />
  </Layout>
);

export default Collections;
