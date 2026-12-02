import { whatsappLink } from "../data/site";
import PearlButton from "./PearlButton";

export default function FinalCTA() {
  return (
    <>
    <section className="final-cta" id="contato" aria-labelledby="contact-title">
      <div className="final-cta__label">
        SEU PROJETO
      </div>

      <div className="final-cta__content">
        <h2 id="contact-title">
          Seu espaço merece
          <br />
          um projeto à altura.
        </h2>

        <p>
          Vamos conversar sobre o seu ambiente e entender o que faz sentido
          para ele.
        </p>

        <PearlButton
          className="final-cta__button"
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
        >
          Solicitar orçamento pelo WhatsApp
        </PearlButton>
      </div>
    </section>
    <section id="avaliacao" aria-labelledby="review-title" style={{ marginInline: "var(--section-x)", padding: "clamp(32px, 5vw, 64px) 16px", textAlign: "center", borderTop: "1px solid var(--gold-28)" }}>
      <span className="eyebrow">SUA OPINIÃO IMPORTA</span>
      <div aria-hidden="true" style={{ color: "var(--gold-light)", fontSize: "26px", letterSpacing: "0.16em", marginBottom: "18px" }}>★★★★★</div>
      <h2 id="review-title" style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "clamp(28px, 4vw, 48px)", margin: 0 }}>Conte como foi sua experiência.</h2>
      <p style={{ color: "var(--text-muted)", lineHeight: 1.8, margin: "16px auto 24px", maxWidth: "520px" }}>Sua avaliação ajuda a Iriceli Móveis a melhorar e outras pessoas a conhecerem nosso trabalho.</p>
      <PearlButton className="final-cta__button" href="https://g.page/r/CYNJugBilJpbEBM/review" target="_blank" rel="noopener noreferrer">Avaliar no Google</PearlButton>
    </section>
    </>
  );
}
