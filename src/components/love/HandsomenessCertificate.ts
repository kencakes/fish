import fishImage from "../../assets/images/fish.png";

import { createElement } from "../../utils/dom";

import "./certificate.css";

export function HandsomenessCertificate(): HTMLElement {
  const section = createElement(
    "section",
    "handsomeness-certificate"
  );

  section.innerHTML = `
    <div class="certificate-inner">

      <span class="certificate-corner certificate-corner--tl">
        ❦
      </span>

      <span class="certificate-corner certificate-corner--tr">
        ❦
      </span>

      <span class="certificate-corner certificate-corner--bl">
        ❦
      </span>

      <span class="certificate-corner certificate-corner--br">
        ❦
      </span>

      <div class="royal-certificate-crown">
        ♔
      </div>

      <div class="royal-certificate-eyebrow">
        The Royal Academy of Fish Excellence
      </div>

      <div class="certificate-ornament">
        ───── ❦ ─────
      </div>

      <h2 class="royal-certificate-title">
        Certificate of Unmatched Handsomeness
      </h2>

      <p class="certificate-introduction">
        This is to officially certify that
      </p>

      <h3 class="certificate-recipient">
        My beloved boyfriend
      </h3>

      <div class="certificate-portrait">
        <span class="certificate-sparkle sparkle-one">
          ✧
        </span>

        <span class="certificate-sparkle sparkle-two">
          ✦
        </span>

        <span class="certificate-sparkle sparkle-three">
          ✧
        </span>

        <span class="certificate-sparkle sparkle-four">
          ✦
        </span>

        <img
          class="certificate-fish-image"
          alt="The most handsome fish in existence"
        />
      </div>

      <p class="certificate-declaration">
        Has been officially declared the most handsome,
        lovable, precious and extraordinary fish in all
        the oceans, across all universes, for all eternity.
      </p>

      <dl class="certificate-record">

        <div class="certificate-record-row">
          <dt>Official ocean ranking</dt>
          <dd>#1 forever</dd>
        </div>

        <div class="certificate-record-row">
          <dt>Competition</dt>
          <dd>Nonexistent</dd>
        </div>

        <div class="certificate-record-row">
          <dt>Replaceability</dt>
          <dd>0%</dd>
        </div>

        <div class="certificate-record-row">
          <dt>Worth</dt>
          <dd>Beyond measure</dd>
        </div>

        <div class="certificate-record-row">
          <dt>Certificate validity</dt>
          <dd>Eternity</dd>
        </div>

      </dl>

      <p class="certificate-dedication">
        No other fish could ever take your place.
        In every ocean, in every lifetime,
        my heart would still choose you.
      </p>

      <div class="certificate-seal" aria-hidden="true">

        <div class="seal-ribbon seal-ribbon--left"></div>
        <div class="seal-ribbon seal-ribbon--right"></div>

        <div class="seal-medallion">
          <div class="seal-medallion-inner">

            <span class="seal-text">
              Officially
            </span>

            <span class="seal-heart">
              ♡
            </span>

            <span class="seal-text">
              Certified
            </span>

          </div>
        </div>

      </div>

      <div class="certificate-signatures">

        <div class="certificate-signature">
          <span class="signature-value">
            Your biggest admirer ♡
          </span>

          <span class="signature-label">
            Authorised signature
          </span>
        </div>

        <div class="certificate-signature">
          <span class="signature-value">
            Today and always
          </span>

          <span class="signature-label">
            Valid until
          </span>
        </div>

      </div>

      <div class="certificate-serial">
        Certificate No. 000001 · One of a kind
      </div>

      <p class="certificate-disclaimer">
        Certified with love. Irrevocable,
        non-transferable and non-negotiable.
      </p>

    </div>
  `;

  const image = section.querySelector<HTMLImageElement>(
    ".certificate-fish-image"
  )!;

  image.src = fishImage;
  image.draggable = false;

  return section;
}