export type LookOccasion =
  | "Wedding"
  | "Engagement"
  | "Reception"
  | "Party"
  | "Photoshoot";

export type LookSkinTone = "Fair" | "Wheatish" | "Medium" | "Deep";

export type LookFinish = "Natural glow" | "Soft glam" | "Full glam";

export type OutfitColourFamily =
  | "Crimson & Maroon"
  | "Ivory, Cream & Champagne"
  | "Blush, Rose & Peach"
  | "Emerald & Sage"
  | "Midnight, Wine & Jewel Tones"
  | "Mustard, Gold & Rust";

export interface LookQuizInput {
  occasion: LookOccasion;
  skinTone: LookSkinTone;
  finish: LookFinish;
  outfitColour: OutfitColourFamily;
}

export interface LookRecommendation {
  styleName: string;
  styleSummary: string;
  baseTip: string;
  eyeAndLipDirection: string;
  hairSuggestion: string;
  nailSuggestion: string;
  enhancedByAi: boolean;
}

const FINISH_STYLE_NAMES: Record<LookFinish, Record<LookOccasion, string>> = {
  "Natural glow": {
    Wedding: "Sunlit Sheer Bridal Radiance",
    Engagement: "Lit-From-Within Silk Glow",
    Reception: "Dewy Champagne Poise",
    Party: "Fresh Satin Glass-Skin",
    Photoshoot: "Editorial Bare-Skin Luminance",
  },
  "Soft glam": {
    Wedding: "Timeless Rose-Gold Bridal Soft Glam",
    Engagement: "Velvet Blush & Shimmer Veil",
    Reception: "Sculpted Champagne Evening Glam",
    Party: "Luminous Soft-Smoky Radiance",
    Photoshoot: "High-Definition Soft Editorial Glam",
  },
  "Full glam": {
    Wedding: "Regal Statement Bridal Allure",
    Engagement: "Jewel-Toned Couture Glam",
    Reception: "Red-Carpet Evening Drama",
    Party: "Bold Kohl & Velvet Glam",
    Photoshoot: "Camera-Sculpted Luxury Editorial",
  },
};

const SKIN_BASE_TIPS: Record<LookSkinTone, Record<LookFinish, string>> = {
  Fair: {
    "Natural glow":
      "Begin with rosewater hydration and a sheer, neutral-peach corrector only where needed, followed by a light-diffusing skin tint so freckles and natural texture breathe.",
    "Soft glam":
      "Prep with a peptide moisture veil and a porcelain-neutral satin foundation blended softly into the neck, adding champagne liquid illuminator along the upper cheekbones.",
    "Full glam":
      "Balance high-coverage velvet foundation with a pearlescent rose-champagne primer underneath so the complexion stays dimensional under flash photography.",
  },
  Wheatish: {
    "Natural glow":
      "Use a hydrating golden-undertone serum primer to neutralise dullness around the mouth and under-eyes, then press a dewy sheer-to-medium base evenly with a damp sponge.",
    "Soft glam":
      "Layer warm honey-undertone concealer thinly before applying a long-wear luminous base; set only the T-zone with translucent powder to preserve cheek glow.",
    "Full glam":
      "Sculpt gently with warm caramel bronzer over a crease-resistant golden-beige matte-satin base that photographs seamlessly from pheras to reception.",
  },
  Medium: {
    "Natural glow":
      "Spot-correct with warm peach undertone around the eyes and keep the rest of the complexion sheer with a hydrating satin skin base and apricot cream blush.",
    "Soft glam":
      "Anchor the look with a transfer-resistant warm olive-golden base, lifting the cheekbones with terracotta-rose cream blush and soft champagne pearl highlights.",
    "Full glam":
      "Build seamless full coverage using thin, pressed layers of warm-toned base and bronze-amber contour, locked in with fine setting mist for 12+ hours.",
  },
  Deep: {
    "Natural glow":
      "Moisturise richly before applying a lightweight, non-ashy neutral-rich skin tint and burnished bronze-plum cream blush for a healthy, reflective sheen.",
    "Soft glam":
      "Use warm orange-red undertone correction sparingly under the eyes, paired with a radiant cocoa-golden base and rich copper-gold cheekbone luminosity.",
    "Full glam":
      "Pair a velvety rich-espresso undertone base with sculpted berry-bronze blush and molten bronze highlighter that glows vibrantly under evening chandeliers.",
  },
};

const OUTFIT_COLOUR_NOTES: Record<
  OutfitColourFamily,
  { eyeLip: string; nail: string }
> = {
  "Crimson & Maroon": {
    eyeLip:
      "Warm antique-gold lid shimmer with soft kohl definition; pair with either classic spiced-crimson lips or muted rosewood-nude so the lehenga stays balanced.",
    nail:
      "Sheer milky-blush almond extensions with ultra-fine gold leaf or classic micro-French tips so mehndi and crimson bangles shine.",
  },
  "Ivory, Cream & Champagne": {
    eyeLip:
      "Rose-bronze wash across the eyelids with fluttery lashes; pair with dusty rose-mauve satin lips for romantic warmth against ivory embroidery.",
    nail:
      "Pearl-glazed ivory ombré or sheer nude extensions with delicate micro-pearl accents.",
  },
  "Blush, Rose & Peach": {
    eyeLip:
      "Soft petal-pink and champagne halo eyes with tightlined brown-black liner; complement with warm rose-berry or terracotta-rose lips.",
    nail:
      "Translucent rose-quartz gel extensions with subtle champagne glitter fade near the cuticle.",
  },
  "Emerald & Sage": {
    eyeLip:
      "Burnished champagne-taupe smoked out at the outer corner; balance emerald tones with warm cinnamon-nude or spiced terracotta lips.",
    nail:
      "Clean natural-pink squoval extensions with minimal gold foil veining.",
  },
  "Midnight, Wine & Jewel Tones": {
    eyeLip:
      "Defined soft-smoky bronze-charcoal eye with inner-corner champagne pop; finish with velvety rosewood or deep berry-plum lip.",
    nail:
      "Glossy sheer cappuccino-nude extensions or a sleek wine-accented French tip.",
  },
  "Mustard, Gold & Rust": {
    eyeLip:
      "Sunlit copper-bronze lids and softly brushed brows; pair with warm peach-nude or brick-terracotta lips for daytime vibrancy.",
    nail:
      "Warm caramel-sheer almond nails with delicate gold chrome French outline.",
  },
};

const OCCASION_HAIR_SUGGESTIONS: Record<
  LookOccasion,
  Record<LookFinish, string>
> = {
  Wedding: {
    "Natural glow":
      "Softly textured low bridal bun framed by loose face tendrils and fresh mogra-rose gajra.",
    "Soft glam":
      "Structured classic low chignon with subtle crown volume, secure dupatta pinning, and floral detailing.",
    "Full glam":
      "Sculpted regal bridal bun accented with passa/maang-tikka anchoring and layered jasmine framing.",
  },
  Engagement: {
    "Natural glow":
      "Airy, Silk-Bliss prepped half-up waves with pearl pins and soft movement.",
    "Soft glam":
      "Glossy Hollywood waves swept behind one shoulder with delicate jewelled hair accessories.",
    "Full glam":
      "Voluminous textured ponytail or braided crown with cascading glossy curls.",
  },
  Reception: {
    "Natural glow":
      "Sleek centre-parted glass hair tucked cleanly behind the ears to spotlight statement earrings.",
    "Soft glam":
      "Softly pinned romantic side-swept waves with sculpted front framing.",
    "Full glam":
      "High-shine sculptural waves or effortless messy-chic updo built for evening dancing.",
  },
  Party: {
    "Natural glow":
      "Bouncy blowout with soft face-framing layers and Silk Bliss shine serum.",
    "Soft glam":
      "Soft brushed-out curls or textured half-tie with subtle crown lift.",
    "Full glam":
      "Defined glamour waves or sleek high-fashion low pony.",
  },
  Photoshoot: {
    "Natural glow":
      "Effortless brushed waves that catch natural window light cleanly.",
    "Soft glam":
      "Controlled editorial waves with clean parting for close-up angles.",
    "Full glam":
      "High-definition sculpted silhouette styled to hold shape across wardrobe changes.",
  },
};

export function generateLocalLook(input: LookQuizInput): LookRecommendation {
  const styleName = FINISH_STYLE_NAMES[input.finish][input.occasion];
  const baseTip = SKIN_BASE_TIPS[input.skinTone][input.finish];
  const colourNotes = OUTFIT_COLOUR_NOTES[input.outfitColour];
  const hairSuggestion =
    OCCASION_HAIR_SUGGESTIONS[input.occasion][input.finish];

  const styleSummary = `Designed for your ${input.occasion.toLowerCase()} in ${input.outfitColour.toLowerCase()}, this ${input.finish.toLowerCase()} direction flatters ${input.skinTone.toLowerCase()} undertones without looking heavy.`;

  return {
    styleName,
    styleSummary,
    baseTip,
    eyeAndLipDirection: colourNotes.eyeLip,
    hairSuggestion,
    nailSuggestion: colourNotes.nail,
    enhancedByAi: false,
  };
}

/**
 * Produces the Look Finder preview: tries the optional server-side Gemini
 * refinement endpoint if available, and ALWAYS falls back silently to the
 * deterministic local planner on any failure or timeout.
 */
export async function findMyLook(
  input: LookQuizInput
): Promise<LookRecommendation> {
  const localFallback = generateLocalLook(input);
  const minimumDelay = new Promise((resolve) => setTimeout(resolve, 1150));

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2400);

    const fetchPromise = fetch("/api/look-finder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      signal: controller.signal,
    })
      .then(async (res) => {
        clearTimeout(timeoutId);
        if (!res.ok) return null;
        const json = (await res.json()) as {
          enhanced?: boolean;
          data?: Partial<LookRecommendation>;
        };
        if (json?.enhanced && json.data?.styleName && json.data?.baseTip) {
          return {
            styleName: json.data.styleName,
            styleSummary: json.data.styleSummary ?? localFallback.styleSummary,
            baseTip: json.data.baseTip,
            eyeAndLipDirection:
              json.data.eyeAndLipDirection ?? localFallback.eyeAndLipDirection,
            hairSuggestion:
              json.data.hairSuggestion ?? localFallback.hairSuggestion,
            nailSuggestion:
              json.data.nailSuggestion ?? localFallback.nailSuggestion,
            enhancedByAi: true,
          } satisfies LookRecommendation;
        }
        return null;
      })
      .catch(() => {
        clearTimeout(timeoutId);
        return null;
      });

    const [, aiResult] = await Promise.all([minimumDelay, fetchPromise]);
    return aiResult ?? localFallback;
  } catch {
    await minimumDelay;
    return localFallback;
  }
}
