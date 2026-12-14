import PageLayout from "@/components/PageLayout";
import crimeTypes from "@/assets/cta-crime/crime-types.png";
import crimePerRider from "@/assets/cta-crime/crime-per-rider.png";
import stationHeatmap from "@/assets/cta-crime/station-heatmap.png";
import crimeRateTrend from "@/assets/cta-crime/crime-rate-trend.png";
import hourDayHeatmap from "@/assets/cta-crime/hour-day-heatmap.png";

const Graphic = ({ src, alt }: { src: string; alt: string }) => (
  <figure className="my-10">
    <img src={src} alt={alt} className="w-full h-auto" loading="lazy" />
  </figure>
);

const CTA_Crime = () => {
  return (
    <PageLayout title="The Red Line’s biggest crime problem isn’t what you think" backTo="/written">
      <article className="max-w-3xl mx-auto px-6">
        <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-body mb-6">
          May 2026
        </p>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
          A dive into the Red Line’s crime problem
        </h1>

        <p className="text-lg text-muted-foreground font-body leading-relaxed mb-4">
          A decade of data shows that theft dominates crime near Red Line stations.
        </p>

        <p className="text-lg text-muted-foreground font-body leading-relaxed mb-12">
          by George Sun
        </p>

        <div className="space-y-6 text-foreground font-body leading-relaxed">
          <p>
            When Weinberg sophomore Anthony Lee heard that his friend had witnessed a stabbing on the
            Red Line, he made himself a promise.
          </p>

          <p>
            “I told myself I’d always Uber back if I’m out late,” Lee says. “I was just shocked that
            something like this could happen to someone I know.”
          </p>

          <p>
            While crimes have gone up significantly compared to pre-COVID-19 levels, the nature of
            that danger is sometimes misunderstood. Stabbings are often the first thing people think
            of when they imagine danger on the CTA, but violent attacks are not the Red Line’s
            defining crime problem. The real threat is quieter, far more common — and it’s happening
            in broad daylight.
          </p>

          <Graphic
            src={crimeTypes}
            alt="Bar chart of crime types near CTA Red Line stations, 2016–2025. Theft leads with about 144,000 reported crimes, followed by battery, deceptive practice, criminal damage and assault."
          />

          <p>
            Theft accounts for nearly half of all reported crime near Red Line stations over the past
            decade, dwarfing every other category by a significant margin. Battery and assault follow
            behind at 14.8% and 6.5%, respectively, a reminder that physical violence remains a real
            concern for daily commuters. Besides property theft and violent crime, deceptive practice,
            a category that encompasses financial fraud, is also quite common.
          </p>

          <Graphic
            src={crimePerRider}
            alt="Bar chart of crimes per 100,000 rides by Red Line station, 2016–2025. Monroe/State is highest at about 196, followed by Jarvis, Lawrence, Harrison and Jackson/State. Fullerton is lowest."
          />

          <p>
            When crime is standardized by ridership, the rankings of which station is considered most
            dangerous shifts drastically. Looking at raw crime numbers alone, several stations in the
            downtown area would dominate — Lake and Monroe, for example, have each seen nearly 40,000
            reported crimes in the past decade, much more than any other station. Once ridership is
            taken into account, crime rates for downtown stations are diluted. Monroe, however, still
            sees the highest number of crimes per 100,000 riders, while quieter, less frequented
            stations like Jarvis, Lawrence and Harrison emerge as disproportionately dangerous
            stations too.
          </p>

          <p>
            This disparity likely has another explanation too. At lower-traffic stations, there are
            fewer bystanders and employees around to monitor and survey surroundings; this can make
            theft or assault feel less deterred.
          </p>

          <Graphic
            src={stationHeatmap}
            alt="Heatmap of annual crime counts by Red Line station from 2016 to 2025, ordered north to south. Lake/State, Monroe/State, Grand/State and Jackson/State are the darkest every year, with a visible drop in 2020 and 2021."
          />

          <p>
            In terms of sheer crime count, downtown stations surrounding the Loop have consistently
            dominated year after year, almost disproportionately when placed next to other CTA
            stations. Lake, Monroe and Jackson stand out as being the Red Line’s persistent crime
            epicenter for a decade. Even as ridership went quiet during COVID, those stations were
            quick to see crime climb back up once pandemic restrictions were lifted.
          </p>

          <Graphic
            src={crimeRateTrend}
            alt="Line chart of Red Line crimes per 100,000 rides from 2016 to 2025. The rate rises from about 51 in 2016 to 66 in 2019, jumps to about 113 in 2020, stays near 110 through 2024, then falls to about 92 in 2025."
          />

          <p>
            While absolute crime has dropped compared to pre-pandemic levels, the crime per rider
            tells a different story. During COVID, the Red Line not only became empty, they also
            became more dangerous. Crime did not fall as fast as ridership did during this time, which 
            is why the rate remained startlingly high. When riders came back, crime did as well, evident 
            by the plateau post-pandemic.
          </p>

          <p>
            The breaking point came in November 2025, when a 26-year-old woman was set on fire on the
            Blue Line just after 9 p.m. In response to this, Federal Transit Administrator Marc
            Molinaro said that the incident “is not isolated and reflects systemic failures in both
            leadership and accountability” in the CTA. This ultimately prompted policy changes: the
            CTA created a security surge plan in December 2025 by increasing the number of law
            enforcement officers from 77 to 120 officers per day.
          </p>

          <p>
            In 2025, the crime rate dips below 100 crimes per 100,000 rides for the first time in
            years. This is a promising trend, although whether this decrease reflects a genuine
            turning point in crime rate will become clearer as data from 2026 is examined.
          </p>

          <Graphic
            src={hourDayHeatmap}
            alt="Heatmap of Red Line crime counts by hour of day and day of week. Crime is lowest from about 3 to 7 a.m. and highest from noon to about 7 p.m., with a smaller spike at midnight on Fridays and weekends."
          />

          <p>
            For the daily commuter, it is important to know when the risks on the Red Line are
            greatest. Conventional wisdom says to avoid commuting after dark, but a decade of data
            shows that crime consistently peaks every day from noon to around 7 p.m., when lunch
            crowds, school dismissals and rush hour commuters fill the stations. When crowds form and
            their surrounding areas become busy, theft crimes, for instance, become inevitable. There
            is one exception to the late-night lull: midnight on Fridays and weekends. This could be
            from the presence of bar crowds, although this is just a hypothesis.
          </p>

          <p>
            The data as a whole reminds commuters to stay alert during the afternoon commute and to
            be aware of their surroundings even at a quiet station — some of the most crime prone
            stations per rider are also the least busy. Policy changes have nevertheless resulted in
            promising safety improvements across the Red Line. If this downward trend holds through
            2026, the CTA could be getting safer for the first time since 2020.
          </p>
        </div>
      </article>
    </PageLayout>
  );
};

export default CTA_Crime;
