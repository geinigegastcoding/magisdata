import { FilmPlayer } from "@/components/film-player";
import { film } from "@/content/film";

export function FilmSection() {
  return (
    <section className="ai-section film-section" id="film">
      <div className="container">
        <div className="section-heading is-centered">
          <p className="section-kicker">Film</p>
          <h2>De hele route in 28 seconden.</h2>
        </div>
        <figure className="film-frame" data-scroll-reveal>
          <FilmPlayer />
          <figcaption>
            Voorbeeld met fictieve gegevens. Muziek:{" "}
            <a href={film.music.href} rel="noopener noreferrer" target="_blank">“{film.music.title}” van {film.music.artist}</a>, ingekort, onder{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/deed.nl" rel="noopener noreferrer license" target="_blank">CC BY 4.0</a>.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
