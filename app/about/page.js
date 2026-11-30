import { pageMetadata } from '@/lib/metadata.js';

export const metadata = pageMetadata({
  title: 'Our Story',
  description: 'Discover what\u2019s overlooked by the market.',
  pathname: '/about/'
});

export default function AboutPage() {
  return (
    <div className="shell">
      <div className="pagehead">
        <p className="eyebrow line">Our story</p>
        <h1>One ecosystem. A shared curiosity.</h1>
        <p className="lead">Research, portfolios, technology and direct conversations, built around following overlooked public companies.</p>
      </div>
      <section className="story-journey-section" aria-labelledby="journey-title">
        <div className="story-journey-intro">
          <div>
            <p className="eyebrow">Nearly four decades in microcap investing</p>
            <h2 id="journey-title">Our Journey</h2>
            <p className="lead">What began as a mission to show others that overlooked smaller cap stocks can deliver a powerful investing edge has grown into a research, technology, and investor-community ecosystem.</p>
          </div>
        </div>
        <div className="story-journey-timeline">
          <article className="story-journey-milestone">
            <span className="story-journey-date">Late 1980s</span>
            <div><h3>The journey begins with a book</h3><p>Maj Soueidan's investing journey begins when his father hands him Peter Lynch's <em>One Up on Wall Street</em> to read. That introduction sparks a lifelong passion for discovering overlooked companies.</p></div>
          </article>
          <article className="story-journey-milestone">
            <span className="story-journey-date">2008</span>
            <div><h3>GeoInvesting takes shape</h3><p>GeoInvesting becomes the home for independent microcap research and company discovery. Across its research history, the team reports identifying more than <strong>300 multibaggers</strong>.</p></div>
          </article>
          <article className="story-journey-milestone">
            <span className="story-journey-date">2009–2016</span>
            <div>
              <h3>Exposing pump-and-dumps and corporate fraud</h3>
              <p>GeoInvesting uncovered <strong>22 pump-and-dump schemes</strong> and helped uncover an estimated <strong>$15 billion in fraud</strong> involving U.S.-listed China-based companies. This work became an important part of GeoInvesting's investigative research history.</p>
              <a className="story-journey-link" href="https://geoinvesting.com/the-evolution-of-u-s-listed-china-based-frauds/" target="_blank" rel="noopener noreferrer">Read The Evolution of U.S. Listed China Based Frauds <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="story-journey-milestone">
            <span className="story-journey-date">2023</span>
            <div><h3>Building investor tools: InfoArb</h3><p>We launch <strong>InfoArb</strong>, an investor research tool designed to help smaller investors work more efficiently by following company news, filings, earnings calls, Delta Sheets and financial data in one place. Real time alerts, filters and earnings calls.</p></div>
          </article>
          <article className="story-journey-milestone">
            <span className="story-journey-date">2024</span>
            <div><h3>Microcap Investing Cliff Notes Index</h3><p>We introduce our quality-focused smaller-cap index to systematically follow overlooked companies. Our index research has identified <strong>more than 80 multibaggers</strong> to date.</p></div>
          </article>
          <article className="story-journey-milestone">
            <span className="story-journey-date">2025</span>
            <div><h3>Expanding our investor tools: Investor Hound</h3><p>We launch <strong>Investor Hound</strong>, a location-based discovery tool that helps investors find public companies nearby and uncover opportunities to connect with businesses while traveling or attending investor events.</p></div>
          </article>
          <article className="story-journey-milestone story-journey-placeholder">
            <span className="story-journey-date">Date TBA</span>
            <div>
              <p className="story-journey-placeholder-tag">Milestone to complete</p>
              <h3>Our First Skull Session</h3>
              <p>A new chapter in direct management conversations and investor dialogue. We'll add the date and story of our first Skull Session here.</p>
            </div>
          </article>
          <article className="story-journey-milestone">
            <span className="story-journey-date">Today</span>
            <div><h3>A nine-person team</h3><p>Our team has grown to <strong>nine people</strong>, bringing together research, investing perspectives, technology, and direct conversations with companies and investors.</p></div>
          </article>
        </div>
        <p className="story-journey-footnote">Company-reported historical figures and research milestones are provided for context; past investment outcomes are not guarantees of future results.</p>
      </section>
      <section className="story-strategy-section" aria-labelledby="strategy-buckets-heading">
        <div className="story-strategy-heading">
          <div>
            <p className="eyebrow">Our investment approach</p>
            <h2 id="strategy-buckets-heading">Strategy Buckets</h2>
            <p className="lead">A look at the different types of opportunities that have shaped our research process. This diversity allows us to have fun and invest through different trends, themes and market environments.</p>
          </div>
        </div>
        <figure className="story-strategy-figure">
          <img src="https://geoinvesting.com/wp-content/uploads/2019/12/Core-Strategies.png" width="681" height="1000" loading="lazy" decoding="async" alt="GeoInvesting investment strategy buckets: long bullish strategies including core holdings, special situations and long shots, and short bearish deep-dive investigations." />
          <figcaption>GeoInvesting Core Investment Strategies. <a href="https://geoinvesting.com/maj-soueidan-beginnings-research-thegladiator/" target="_blank" rel="noopener noreferrer">View original source ↗</a></figcaption>
        </figure>
      </section>
    </div>
  );
}
