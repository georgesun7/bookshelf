import PageLayout from "@/components/PageLayout";

const NonviolentGunPossession = () => {
  return (
    <PageLayout title="How are nonviolent gun possession cases handled in Cook County?" backTo="/written">
      <article className="max-w-3xl mx-auto px-6">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-body mb-6">
          July 2026
        </p>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
          How are nonviolent gun possession cases handled in Cook County?
        </h1>

        <p className="text-lg text-muted-foreground font-body leading-relaxed mb-12">
          Three diversion programs now offer alternatives to prosecution in cases where licensing is
          often the main issue, though a relatively small number of cases are being referred to them.
        </p>

        {/* Flourish chart. Change the height if the chart gets cut off or has extra space. */}
        <iframe
          src="https://flo.uri.sh/visualisation/29700531/embed"
          title="Nonviolent gun possession cases in Cook County"
          className="w-full border-0 mb-10"
          style={{ height: "600px" }}
          scrolling="no"
          loading="lazy"
        />

        <a
          href="https://www.chicagoreporter.com/how-are-nonviolent-gun-possession-cases-handled-in-cook-county/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground font-body underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          Read the full story in The Chicago Reporter →
        </a>
      </article>
    </PageLayout>
  );
};

export default NonviolentGunPossession;
