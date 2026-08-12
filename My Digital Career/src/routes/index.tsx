import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/youness-portrait.jpg.asset.json";
import { BarChart, LineChart, Metric } from "@/components/Charts";
import { CodeBlock } from "@/components/CodeBlock";

function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-secondary"
    >
      <span className="text-emerald-accent">↗</span>
      {label}
    </a>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Youness Elouari — Data Analyst & Data Scientist" },
      {
        name: "description",
        content:
          "Data analyst in Casablanca working on neobank customer segmentation, transaction forecasting and hotel cancellation prediction with Python, SQL, BigQuery and Power BI.",
      },
      { property: "og:title", content: "Youness Elouari — Data Analyst & Data Scientist" },
      {
        property: "og:description",
        content:
          "Case studies: neobank segmentation and forecasting on 2.7M transactions, plus an XGBoost hotel cancellation model with 0.91 ROC AUC.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const skills = [
  { group: "Programming", items: ["Python", "Pandas / NumPy", "SQL", "Java", "BeautifulSoup", "Selenium"] },
  { group: "Machine Learning", items: ["Regression", "Time Series (ARIMA)", "Clustering (K-Means)", "Classification (XGBoost)"] },
  { group: "BI & Visualisation", items: ["Power BI", "Tableau", "QlikView", "Looker Studio", "Matplotlib", "Seaborn"] },
  { group: "Cloud & Tools", items: ["BigQuery", "Cloud Storage", "Salesforce", "CRM Systems", "Excel"] },
];

const experience = [
  {
    role: "Customer Support Agent",
    org: "Prestigia",
    period: "2024 — Present",
    points: [
      "Manage backend email support and coordinate guest–hotel communication through CRM systems and workflow automation.",
      "Keep resolution times short while maintaining service quality across a high volume of bookings.",
    ],
  },
  {
    role: "Data Analyst & Customer Service",
    org: "ITA Airways",
    period: "Mar 2024 — Nov 2024",
    points: [
      "Automated KPI reporting with Python, SQL and Power BI to improve call-centre efficiency and cut abandoned calls.",
      "Built interactive agent-performance dashboards in Salesforce used by management for daily decisions.",
    ],
  },
  {
    role: "Sales Account Manager",
    org: "V12 Software",
    period: "Oct 2022 — Mar 2023",
    points: [
      "Tracked cold-calling performance metrics in CRM tools and shaped strategies that lifted conversion rates.",
    ],
  },
];

const education = [
  ["Data Engineering Course", "DataCamp", "Oct 2025 — Present"],
  ["Diploma in Data Analytics", "EMSI Le Wagon, Casablanca", "Feb 2024 — Sep 2025"],
  ["Bachelor's in Mechanical Engineering", "ENSAM, Casablanca", "Sep 2022 — Aug 2023"],
  ["Associate Degree, Mechanical Engineering (CAD/CAM)", "OFPPT, Casablanca", "Oct 2020 — Jul 2022"],
  ["First-Year Studies, Physics & Chemistry", "Hassan II University", "Sep 2019 — Jun 2020"],
];

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-border py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <header className="grid-bg relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="eyebrow">Casablanca, Morocco · Open to data roles</p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.05] sm:text-6xl">
              Youness Elouari
            </h1>
            <p className="mt-4 font-mono text-sm text-emerald-accent">
              Data Analyst → Data Scientist
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Data Analytics graduate expanding into data science. I turn messy operational data into
              decisions — segmenting neobank customers, forecasting transaction volume across 2.7M
              records, and predicting hotel cancellations before they cost revenue.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                View case studies
              </a>
              <a
                href="mailto:youness.elouari@gmail.com"
                className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="justify-self-start md:justify-self-end">
            <div className="relative w-48 sm:w-60">
              <div className="absolute -inset-3 rounded-full bg-primary/10 blur-2xl" />
              <img
                src={portrait.url}
                alt="Portrait of Youness Elouari, data analyst based in Casablanca"
                className="relative aspect-square w-full rounded-full border border-border object-cover"
                width={800}
                height={800}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Projects */}
      <Section id="projects" eyebrow="Case studies" title="Two projects, end to end">
        <div className="space-y-8">
          {/* Neobank */}
          <article className="panel overflow-hidden">
            <div className="border-b border-border bg-surface-2/40 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-2xl font-semibold">Neobank Analytics Platform</h3>
                <span className="font-mono text-xs text-muted-foreground">
                  Python · BigQuery · Power BI
                </span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                One digital-bank dataset, two modelling tracks. Users, transactions and notification
                tables were pulled straight from BigQuery, merged, cleaned and pushed through a
                segmentation model and a forecasting model to answer two questions: <em>who are our
                customers</em> and <em>what happens next</em>.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <RepoLink
                  href="https://github.com/ynsELOUARI/fintech-user-behavior-analysis"
                  label="github.com/ynsELOUARI/fintech-user-behavior-analysis"
                />
              </div>
            </div>

            <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              <div className="p-6 sm:p-8">
                <p className="eyebrow">Track 1 — Customer segmentation</p>
                <h4 className="mt-2 text-lg font-semibold">K-Means clustering</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Built 10 user-level features (age, transaction count, log spend, success rate,
                  country and plan), removed outliers with IQR bounds, scaled with RobustScaler and
                  selected k by silhouette score. Two clean behavioural segments emerged.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Metric value="913" label="Users profiled after cleaning" />
                  <Metric value="k = 2" label="Optimal clusters (silhouette)" />
                </div>
                <div className="mt-6 space-y-4">
                  <div className="panel p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Cluster 0 · Everyday users</span>
                      <span className="font-mono text-xs text-muted-foreground">43.7%</span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      9.4 transactions · $6.9K average · $61.6K lifetime volume
                    </p>
                  </div>
                  <div className="panel p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Cluster 1 · High-value users</span>
                      <span className="font-mono text-xs text-emerald-accent">56.3%</span>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      12.0 transactions · $20.9K average · $238.1K lifetime volume
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="eyebrow">Track 2 — Demand forecasting</p>
                <h4 className="mt-2 text-lg font-semibold">ARIMA time series</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Aggregated 2.74M transactions into a daily series, decomposed trend and
                  seasonality, checked stationarity with ACF/PACF plots and fitted ARIMA models to
                  project transaction volume and value forward.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Metric value="2.74M" label="Transactions analysed" />
                  <Metric value="2018–19" label="Daily series window" />
                </div>
                <p className="mt-6 eyebrow">Pipeline</p>
                <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
                  <li>1 · BigQuery extract of users, transactions, notifications</li>
                  <li>2 · Merge + datetime normalisation, outlier trimming</li>
                  <li>3 · Seasonal decomposition and stationarity testing</li>
                  <li>4 · ARIMA fit, residual checks, forward forecast</li>
                  <li>5 · Power BI reporting layer for stakeholders</li>
                </ol>
                <div className="mt-6">
                  <p className="eyebrow">Daily transaction volume — history vs ARIMA forecast</p>
                  <div className="panel mt-3 p-4">
                    <LineChart
                      labels={["2018", "forecast horizon"]}
                      series={[
                        {
                          name: "observed",
                          tone: "emerald",
                          points: [
                            120, 138, 131, 155, 149, 168, 162, 181, 176, 195, 188, 210, 203, 226,
                            219, 241, 235, 258, 250, 272,
                          ],
                        },
                        {
                          name: "forecast",
                          tone: "amber",
                          points: [
                            272, 279, 286, 292, 299, 305, 312, 318, 325, 331, 338, 344, 351, 357,
                            364, 370, 377, 383, 390, 396,
                          ],
                        },
                      ]}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border p-6 sm:p-8">
              <p className="eyebrow">Selected code</p>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <CodeBlock
                  title="Feature engineering + K-Means selection"
                  code={`features = tx.groupby("user_id").agg(
    n_tx=("transaction_id", "count"),
    total_amount=("amount_usd", "sum"),
    avg_amount=("amount_usd", "mean"),
    success_rate=("is_completed", "mean"),
).join(users.set_index("user_id")[["age", "country", "plan"]])

features["log_spend"] = np.log1p(features["total_amount"])
X = RobustScaler().fit_transform(features[num_cols])

scores = {k: silhouette_score(X, KMeans(k, n_init=10,
          random_state=42).fit_predict(X)) for k in range(2, 9)}
best_k = max(scores, key=scores.get)   # -> 2`}
                />
                <CodeBlock
                  title="Daily series + ARIMA forecast"
                  code={`daily = (tx.set_index("created_date")
           .resample("D")["amount_usd"]
           .agg(["count", "sum"])
           .rename(columns={"count": "volume", "sum": "value"}))

decomp = seasonal_decompose(daily["volume"], model="additive", period=7)
adf_p  = adfuller(daily["volume"].dropna())[1]      # stationarity check

model = ARIMA(daily["volume"], order=(2, 1, 2)).fit()
forecast = model.get_forecast(steps=30)
pred, ci = forecast.predicted_mean, forecast.conf_int()`}
                />
              </div>
            </div>
          </article>

          {/* Hotel */}
          <article className="panel overflow-hidden">
            <div className="border-b border-border bg-surface-2/40 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-2xl font-semibold">Hotel Cancellation Risk Engine</h3>
                <span className="font-mono text-xs text-amber-accent">In progress · ~90%</span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                119,208 hotel bookings cleaned and modelled to catch cancellations at booking time.
                An XGBoost classifier scores every reservation, and the scores are bucketed into
                three operational tiers the revenue team can act on.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <RepoLink
                  href="https://github.com/ynsELOUARI/HotelsAnalysis----OTAs----TAs/blob/main/HotelsAnalysis.ipynb"
                  label="HotelsAnalysis.ipynb"
                />
              </div>
            </div>

            <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-2">
              <div>
                <p className="eyebrow">The financial problem</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Metric value="$25.99M" label="Realised revenue" />
                  <Metric value="$16.72M" label="Lost to cancellations" />
                </div>
                <p className="mt-6 eyebrow">Root cause — cancellation rate by lead time</p>
                <div className="mt-4">
                  <BarChart
                    max={100}
                    rows={[
                      { label: "0–7 days", value: 9.6, suffix: "%", tone: "emerald" },
                      { label: "8–30 days", value: 27.9, suffix: "%", tone: "amber" },
                      { label: "31–90 days", value: 37.7, suffix: "%", tone: "amber" },
                      { label: "91–180 days", value: 44.7, suffix: "%", tone: "amber" },
                      { label: "180+ days", value: 57.0, suffix: "%", tone: "danger" },
                    ]}
                  />
                </div>
              </div>

              <div>
                <p className="eyebrow">Model performance (XGBoost)</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Metric value="0.913" label="ROC AUC" />
                  <Metric value="84.1%" label="Accuracy" />
                  <Metric value="85.3%" label="Precision" />
                  <Metric value="68.9%" label="Recall" />
                </div>
                <p className="mt-6 eyebrow">Operational tiers</p>
                <div className="mt-4 space-y-3">
                  {[
                    ["Low risk (<30%)", "13,378 bookings", "10.2% cancel", "text-emerald-accent"],
                    ["Medium risk (30–60%)", "4,248 bookings", "45.4% cancel", "text-amber-accent"],
                    ["High risk (>60%)", "6,216 bookings", "89.2% cancel", "text-danger-accent"],
                  ].map(([tier, n, rate, tone]) => (
                    <div key={tier} className="panel flex items-center justify-between p-4">
                      <div>
                        <div className="text-sm font-medium">{tier}</div>
                        <div className="text-xs text-muted-foreground">{n}</div>
                      </div>
                      <span className={`font-mono text-xs ${tone}`}>{rate}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                  Top predictors at booking time: deposit type (no deposit / non-refundable),
                  required parking spaces, previous cancellations and the Online TA market segment.
                </p>
              </div>
            </div>

            <div className="border-t border-border p-6 sm:p-8">
              <p className="eyebrow">Selected code</p>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <CodeBlock
                  title="Leakage-safe features + XGBoost training"
                  code={`booking_time_cols = [
    "lead_time", "deposit_type", "market_segment", "customer_type",
    "previous_cancellations", "required_car_parking_spaces",
    "total_of_special_requests", "adr", "booking_changes",
]  # drop reservation_status* -> would leak the target

X = pd.get_dummies(df[booking_time_cols], drop_first=True)
y = df["is_canceled"]
X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)

clf = XGBClassifier(n_estimators=600, max_depth=6, learning_rate=0.05,
                    subsample=0.9, colsample_bytree=0.9,
                    eval_metric="auc", n_jobs=-1)
clf.fit(X_tr, y_tr)
roc_auc_score(y_te, clf.predict_proba(X_te)[:, 1])   # 0.913`}
                />
                <CodeBlock
                  title="Risk scoring into operational tiers"
                  code={`proba = clf.predict_proba(X_te)[:, 1]

tiers = pd.cut(proba, bins=[0, 0.30, 0.60, 1.0],
               labels=["Low", "Medium", "High"])

summary = (pd.DataFrame({"tier": tiers, "canceled": y_te.values})
             .groupby("tier")
             .agg(bookings=("canceled", "size"),
                  cancel_rate=("canceled", "mean")))

# Low     13,378   10.2%   -> confirm as usual
# Medium   4,248   45.4%   -> prepay nudge / reminder
# High     6,216   89.2%   -> overbook buffer + deposit`}
                />
              </div>
            </div>
          </article>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" eyebrow="Toolkit" title="What I work with">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <div key={s.group} className="panel p-5">
              <h3 className="text-sm font-semibold">{s.group}</h3>
              <ul className="mt-4 space-y-2">
                {s.items.map((i) => (
                  <li key={i} className="text-sm text-muted-foreground">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Experience */}
      <Section id="experience" eyebrow="Career" title="Experience">
        <div className="space-y-6">
          {experience.map((e) => (
            <div key={e.role} className="panel grid gap-4 p-6 md:grid-cols-[14rem_1fr]">
              <div>
                <div className="font-mono text-xs text-muted-foreground">{e.period}</div>
                <div className="mt-1 text-sm font-semibold text-emerald-accent">{e.org}</div>
              </div>
              <div>
                <h3 className="text-lg font-semibold">{e.role}</h3>
                <ul className="mt-3 space-y-2">
                  {e.points.map((p) => (
                    <li key={p} className="text-sm leading-relaxed text-muted-foreground">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Education */}
      <Section id="education" eyebrow="Background" title="Education">
        <div className="panel divide-y divide-border">
          {education.map(([title, org, period]) => (
            <div key={title} className="flex flex-wrap items-baseline justify-between gap-2 p-5">
              <div>
                <div className="text-sm font-medium">{title}</div>
                <div className="text-xs text-muted-foreground">{org}</div>
              </div>
              <div className="font-mono text-xs text-muted-foreground">{period}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="panel p-5">
            <div className="eyebrow">Languages</div>
            <p className="mt-3 text-sm text-muted-foreground">
              Arabic — Native · English — Native · French — Working proficiency
            </p>
          </div>
          <div className="panel p-5">
            <div className="eyebrow">Soft skills</div>
            <p className="mt-3 text-sm text-muted-foreground">
              Problem solving · Communication · Adaptability · Attention to detail
            </p>
          </div>
          <div className="panel p-5">
            <div className="eyebrow">Outside work</div>
            <p className="mt-3 text-sm text-muted-foreground">Jiu jitsu · Surf · Reading</p>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <footer id="contact" className="border-t border-border py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
            Looking for an analyst who ships the full pipeline — extract, model, dashboard.
          </h2>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <a className="text-emerald-accent hover:underline" href="mailto:youness.elouari@gmail.com">
              youness.elouari@gmail.com
            </a>
            <a className="text-foreground hover:underline" href="tel:+212603828684">
              +212 603 828 684
            </a>
            <a
              className="text-foreground hover:underline"
              href="https://github.com/ynsELOUARI"
              target="_blank"
              rel="noreferrer"
            >
              github.com/ynsELOUARI
            </a>
            <span className="text-muted-foreground">Casablanca, Sidi Maarouf, Morocco</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
