import PageLayout from "@/components/PageLayout";

const ElectedSchoolBoard = () => {
  return (
    <PageLayout title="What challenges will Chicago’s next elected school board face?" backTo="/written">
      <article className="max-w-3xl mx-auto px-6">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-body mb-6">
          July 2026
        </p>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
          What challenges will Chicago’s next elected school board face?
        </h1>

        {/* Flourish charts. Change the height if a chart gets cut off or has extra space. */}
        <iframe
          src="https://flo.uri.sh/visualisation/31245676/embed"
          title="Chicago elected school board chart"
          className="w-full border-0 mb-10"
          style={{ height: "600px" }}
          scrolling="no"
          loading="lazy"
        />

        <iframe
          src="https://flo.uri.sh/visualisation/31245681/embed"
          title="Chicago elected school board map"
          className="w-full border-0 mb-10"
          style={{ height: "1000px" }}
          scrolling="no"
          loading="lazy"
        />

        <a
          href="https://www.chicagoreporter.com/what-challenges-will-chicagos-next-elected-school-board-face/"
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

export default ElectedSchoolBoard;
