# Less Trace | Liwa · أثر أقل | ليوا

**Tatweer Hackathon · Edition 2 · Environment · Al Dhafra**

[Open in English](https://yousifabdulsalam9-max.github.io/liwa-less-trace/?lang=en) · [العربية](https://yousifabdulsalam9-max.github.io/liwa-less-trace/) · [Six-step demo](https://yousifabdulsalam9-max.github.io/liwa-less-trace/#demo) · [Watch 51 seconds](https://yousifabdulsalam9-max.github.io/liwa-less-trace/demo.html) · [Group bottle check](https://yousifabdulsalam9-max.github.io/liwa-less-trace/?lang=en#trip)

A group leaves a campsite with twelve bottles. Eight are packed for the drive home and two went into a suitable bin. **Where are the other two?** Less Trace flags the gap while the group can still look under the seats and around the camp.

## Try the working core

| Try this | What to look for |
| --- | --- |
| [A full bin at Liwa Festival](https://yousifabdulsalam9-max.github.io/liwa-less-trace/?lang=en&case=festival.bottles.full) | Keep the area clear. Copy a plan with a link that restores the same choices. |
| [A campsite with mixed waste](https://yousifabdulsalam9-max.github.io/liwa-less-trace/?lang=en&case=camp.mixed.unknown) | Check what the bin accepts. Carry waste out if unsure. |
| [A sofa at home](https://yousifabdulsalam9-max.github.io/liwa-less-trace/?lang=en&case=home.bulky.unknown) | Prepare a photo and open the TAMM service directly in the selected language. Keep furniture inside the property until collection has been coordinated. No real request is needed to test. |
| [Before you leave](https://yousifabdulsalam9-max.github.io/liwa-less-trace/?lang=en#trip) | Enter 12 brought, 8 packed and 2 binned. Find the gap of 2. Change packed to 10 and tick all three checks. Save a PNG or share the summary. |

## What changed since Check-in 2

The first prototype returned a disposal instruction. The new release also checks whether a group can account for its bottles before departure. A group uses one device and counts each bottle once. Counting more than the starting total blocks the card. Matching the total still leaves a site sweep to do. Demo counts are isolated from a real trip.

The guide now has visible choices, a copyable service name, Arabic and English layouts, scenario links and a downloadable offline copy. Open the saved HTML in a browser. Public services still require a connection. The feedback card separates the guide's recommendation from the participant's own action and records whether they needed help.

## Residential service update

The guide now identifies households alongside visitors, embeds Noto Sans Arabic for offline reading and opens the [Tadweer Group service on TAMM](https://www.tamm.abudhabi/en/life-events/individual/HousingProperties/units/RequestforCollectionandTransferofLargeScaleWastesfromResidentialAreas) directly. The result lists photos, the published two-working-day duration and no additional fees. The service name can still be copied as a fallback. 

## How to check the evidence

Use [the feedback panel](https://yousifabdulsalam9-max.github.io/liwa-less-trace/?lang=en#test) after trying a task without hints. A tester copies their own response and returns it privately. No name or sign-in is needed. A session time includes writing the response. A software check or guided demo is never counted as a person.

Run **node checks.cjs** from this folder. The script checks 20 valid guidance routes in each language and 17,576 counter and checklist combinations. It exercises the functions in index.html with no package installation. These checks cover decision logic. They cannot verify real-world disposal or prove a reduction in litter.

## Scope and sources

- [Tadweer Group on Al Dhafra collection](https://www.tadweer.ae/media/al-dhafra-mobilisation-awareness-campaign-tajmeee-waste-collection) describes the Liwa rollout and the residential furniture and garden waste channel.
- [Tadweer Group Services Guide, p. 20](https://www.tadweer.ae/wp-content/uploads/2025/08/Tadweer-Group-Services-Guide.pdf#page=20) covers the TAMM service, UAE PASS and collection coordination.
- [Liwa International Festival visitor guide](https://liwainternationalfestival.ae/en/plan-your-visit) supplies the local event context.

The guide is independent. Bin conditions are user-selected simulations. It does not read sensors, locate bins or submit requests. Trip counts are self-reported, saved locally where available and can be reset. Feedback stays in the page until the tester shares it. No analytics, location permission or third-party scripts are used.

## Field validation

For a future pilot, first ask groups to count their bottles, then record gaps before and after the sweep. Independently count bottles left at comparable sites after departure. Report unresolved counts and observed litter separately. A matching count alone cannot establish recycling or environmental impact.

Built during the hackathon with AI assistance for implementation, testing and documentation.
