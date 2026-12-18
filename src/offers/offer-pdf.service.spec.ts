import { describe, it, expect } from "bun:test";
import { OfferPdfService } from "./offer-pdf.service";
import type { OfferPdfRequest } from "./dto/offer-pdf-request.dto";

describe("OfferPdfService with QR Branding", () => {
  const service = new OfferPdfService();

  const baseRequest: OfferPdfRequest = {
    company: {
      name: "Fliesenleger Meisterbetrieb",
      street: "Werkstraße",
      houseNumber: "12",
      zipCode: "10115",
      city: "Berlin",
      phone: "030 123456",
      email: "info@fliesen-meister.de",
      logoBase64: null,
    },
    offer: {
      offerNumber: "AN-2026-TEST",
      date: "13.09.2026",
      employeeName: "Max Mustermann",
      netto: 1000.0,
      brutto: 1190.0,
      vortext: "<p>Sehr geehrte Damen und Herren,</p>",
      nachtext: "<p>Vielen Dank für Ihren Auftrag.</p>",
      recipient: {
        forename: "Erika",
        lastname: "Musterfrau",
        street: "Gartenweg",
        houseNr: "4",
        plz: "10243",
        ort: "Berlin",
      },
      installationSite: {
        street: "Gartenweg",
        houseNumber: "4",
        zipCode: "10243",
        city: "Berlin",
      },
      groups: [
        {
          title: "Badezimmer EG",
          positions: [
            {
              itemName: "Fliesenverlegung Wand",
              quantity: 20,
              unit: "m²",
              sellingPrice: 45.0,
              positionSumme: 900.0,
              shortText: null,
              bigText: "<p>Fachgerechte Verlegung von Wandfliesen</p>",
            },
            {
              itemName: "Grundierung",
              quantity: 20,
              unit: "m²",
              sellingPrice: 5.0,
              positionSumme: 100.0,
              shortText: null,
              bigText: null,
            },
          ],
        },
      ],
    },
    branding: {
      enabled: true,
      label: "Erstellt mit FUENEX Tiles",
      url: "https://fuenex.de/r?c=123e4567-e89b-12d3-a456-426614174000",
    },
  };

  it("renders PDF buffer when branding and QR are enabled", async () => {
    const buffer = await service.render(baseRequest);
    expect(buffer).toBeDefined();
    expect(buffer.length).toBeGreaterThan(1000);
  });

  it("renders PDF buffer when branding is disabled", async () => {
    const unbrandedRequest: OfferPdfRequest = {
      ...baseRequest,
      branding: {
        enabled: false,
        label: "Erstellt mit FUENEX Tiles",
        url: null,
      },
    };
    const buffer = await service.render(unbrandedRequest);
    expect(buffer).toBeDefined();
    expect(buffer.length).toBeGreaterThan(1000);
  });
});
