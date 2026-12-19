// Each example describes a hypothetical buyer brief, never an actual order or test result.
export type Matrix = [string, string, string][];
export type QA = [string, string][];
export type Guide = {
  lead: string;
  families: Matrix;
  example: string;
  checklist: Matrix;
  risk: string;
  decision: string;
  cost: string;
  faq: QA;
  related: string[];
};
export const guides: Record<string, Guide> = {
  "home-living": {
    lead: "A bowl can match the sample and still arrive chipped. We compare the finish, the way pieces stack and the cost of protecting each set on the way to your warehouse.",
    families: [
      [
        "Ceramic tableware",
        "Bowls, plates and mugs",
        "Specify the clay body, glaze range, foot finish and stack height. Ask for pieces from different kiln positions.",
      ],
      [
        "Wooden kitchenware",
        "Serving boards, spoons and utensil sets",
        "Name the wood species, coating and edge profile. Compare the feel of the handle and check for splinters after washing.",
      ],
      [
        "Home storage",
        "Drawer organizers, nesting bins and baskets",
        "Give the usable inside dimensions. Test lid fit and how easily a nested set separates after packing.",
      ],
    ],
    example: "1,200 sets of stoneware bowls",
    checklist: [
      [
        "Set contents",
        "Four bowls per box, 15 cm rim diameter",
        "Count each size and measure across two axes. Agree on the allowed diameter variation.",
      ],
      [
        "Glaze & finish",
        "Sage green with a matte exterior",
        "Compare under the same light against signed light and dark reference pieces. Photograph pinholes and exposed edges.",
      ],
      [
        "Stacking",
        "One set must fit a 19 cm shelf opening",
        "Stack four pieces and measure overall height. Check for rocking and contact between the foot and the glaze.",
      ],
      [
        "Retail packaging",
        "Six sets per export carton, individual dividers",
        "Open a packed carton, check the rim clearance and record dimensions and gross weight for the freight quote.",
      ],
      [
        "Intended use",
        "Food service in the buyer’s destination market",
        "Match the product, glaze and intended use to supporting documents. Agree on any independent testing before production.",
      ],
    ],
    risk: "What if the sample looks right but the shipment breaks?",
    decision:
      "Ask for a packed production set before approving the carton. If two rims can touch when the box moves, change the divider and check the packed set again. Keep photos of the approved layout for final inspection.",
    cost: "Compare the cost per protected set. A lower unit price can disappear once you add a retail box, separators and the freight for a larger carton.",
    faq: [
      [
        "How do I agree on acceptable glaze variation?",
        "Approve several physical pieces that show the lightest and darkest acceptable finish. Keep one set with the factory and another with the inspector.",
      ],
      [
        "Can I combine ceramics and wooden tools in one gift box?",
        "Yes. Specify every component on the packing list, ask who assembles the set, and check that handles cannot strike the ceramic surface.",
      ],
      [
        "Does a visual check cover food contact requirements?",
        "No. A visual check covers appearance and workmanship. Identify the destination and intended use so you can separately confirm which documents or lab work you need.",
      ],
    ],
    related: [
      "sample-management",
      "private-label-packaging",
      "quality-inspection",
    ],
  },
  "textiles-hospitality": {
    lead: "Choose hotel textiles by how they look, feel and fit after laundering. We compare fabric construction, finished weight and wash samples before you commit to a repeat order.",
    families: [
      [
        "Bath towels",
        "Bath sheets, hand towels and washcloths",
        "Compare pile construction, weight per square metre and edge binding on equal finished sizes.",
      ],
      [
        "Bed linen",
        "Flat sheets, fitted sheets and duvet covers",
        "Specify yarn, weave, pocket depth and the dimensions needed after washing.",
      ],
      [
        "Bathrobes",
        "Terry, waffle and velour robes",
        "Match the size chart to garment measurements, then compare belt loops and stress seams.",
      ],
    ],
    example: "2,000 white hotel bath towels",
    checklist: [
      [
        "Finished size",
        "70 × 140 cm before washing",
        "Lay each sample flat without stretching. Record length and width again after the agreed wash cycle.",
      ],
      [
        "Fabric mass",
        "500 g/m² target",
        "A 0.98 m² towel at this target is roughly 490 g. Check the weighing method and the effect of borders.",
      ],
      [
        "Construction",
        "Cotton terry with double-stitched hems",
        "Inspect corners for open seams and compare loop height across the towel.",
      ],
      [
        "Wash trial",
        "Three cycles using the hotel’s laundry settings",
        "Record dimensions, loose threads, shade and hand feel after each cycle.",
      ],
      [
        "Packing",
        "Ten pieces per bundle by size",
        "Match size labels to the contents and count the bundles in a shipping carton.",
      ],
    ],
    risk: "Why do two 500 GSM towels feel different?",
    decision:
      "Pile height, yarn and finishing change the feel. Request comparable Gaoyang samples, wash them under the same conditions and keep a signed reference for the next batch.",
    cost: "Match the finished dimensions before comparing prices per piece. Ask suppliers to separate embroidery setup, laundry trials and bundle packing.",
    faq: [
      [
        "Can we quote by weight alone?",
        "Weight helps compare similar constructions. Include the finished size, fiber mix and a reference texture so a heavier border does not hide a thinner pile.",
      ],
      [
        "How should we specify an embroidered logo?",
        "Send artwork, thread colors and placement measured from a finished edge. Approve a washed embroidered sample for puckering.",
      ],
    ],
    related: ["product-sourcing", "sample-management", "quality-inspection"],
  },
  "bags-accessories": {
    lead: "A sample bag can look right while using a lighter lining or a different zipper. Fix the components, load conditions and stitching details before comparing factory offers.",
    families: [
      [
        "Travel bags",
        "Duffels, weekenders and garment bags",
        "Compare base reinforcement, carry handles and shoulder strap anchors under the intended load.",
      ],
      [
        "Backpacks",
        "Laptop bags, school packs and daypacks",
        "Measure usable sleeve space, strap adjustment and foam thickness.",
      ],
      [
        "Small accessories",
        "Organizers, cosmetic bags and pouches",
        "Check trim colors, zipper travel, logo alignment and the internal layout.",
      ],
    ],
    example: "800 branded canvas weekenders",
    checklist: [
      [
        "Shell",
        "Olive canvas, approved swatch A",
        "Check fabric weight and shade against the signed cutting.",
      ],
      [
        "Zippers",
        "Two sliders on the main opening",
        "Run the sliders around both curves with the bag filled and check for lining snags.",
      ],
      [
        "Carry test",
        "8 kg packed load for a buyer-defined trial",
        "Agree on duration and repetitions. Examine anchor stitching before and after the trial.",
      ],
      [
        "Branding",
        "Woven label centered on the front pocket",
        "Measure placement from the pocket seam and verify the artwork revision.",
      ],
      [
        "Packing",
        "Flat pack with protected metal fittings",
        "Unpack a sample and inspect for hardware marks or permanent folds.",
      ],
    ],
    risk: "How can a reorder drift from the first sample?",
    decision:
      "A factory may switch webbing, lining or hardware when a color is out of stock. Keep an approved component list with close-up photos and request a revised sample for substitutions.",
    cost: "Ask Baigou suppliers to split fabric, hardware, decoration and packing. Compare minimums per color as well as the total order quantity.",
    faq: [
      [
        "Can several colors share one minimum?",
        "Ask separately about the sewing minimum and the dye lot for each material. Stock colors may allow a smaller first run.",
      ],
      [
        "What should I send for a custom bag?",
        "A front and back view, internal layout, dimensions, load and logo file are enough for a first review. Add a physical sample for feel and fit.",
      ],
    ],
    related: ["oem-odm-customization", "sample-management", "order-management"],
  },
  "building-materials": {
    lead: "Two rolls of mesh can have the same outer dimensions and very different wire content. We put gauge, opening size and coating on the same basis before comparing prices.",
    families: [
      [
        "Welded mesh",
        "Fence panels and reinforcement sheets",
        "Define wire diameter, opening convention, panel tolerance and weld checks.",
      ],
      [
        "Woven mesh",
        "Screens, rolls and filter cloth",
        "Identify weave, clear aperture, wire material and edge type.",
      ],
      [
        "Fence fittings",
        "Posts, clips and fasteners",
        "Match hole centers, thread size and finish to the mating panel.",
      ],
    ],
    example: "120 rolls of welded wire mesh",
    checklist: [
      [
        "Roll size",
        "1 m wide × 25 m long",
        "Measure width at several positions and verify length on an agreed sample roll.",
      ],
      [
        "Wire",
        "2 mm steel core",
        "Specify whether measurement is before coating. Request the matching material record.",
      ],
      [
        "Opening",
        "50 mm clear square aperture",
        "Measure clear openings in both directions and distinguish them from center spacing.",
      ],
      [
        "Coating",
        "Galvanized after welding",
        "Review the process record and check joints for uncovered areas. Request a coating test if specified.",
      ],
      [
        "Dispatch",
        "12 rolls per bundle",
        "Check bundle tags, protected ends and the actual gross weight against the packing list.",
      ],
    ],
    risk: "Is a cheaper roll actually the same mesh?",
    decision:
      "Ask the Anping supplier whether the quoted diameter includes the coating. Match the aperture definition and roll length, then compare sample weight per square metre before negotiating.",
    cost: "Normalize price per square metre at a common specification. Show pallet weight and freight separately so heavier rolls do not distort the comparison.",
    faq: [
      [
        "Should I send a drawing or a sample?",
        "A dimensioned sketch helps identify the opening convention. Add a sample if finish or edge treatment is difficult to describe.",
      ],
      [
        "Can photos confirm coating thickness?",
        "Photos can show bare areas. For a thickness or mass requirement, specify the measurement method and evidence you expect.",
      ],
    ],
    related: [
      "supplier-verification",
      "factory-audit",
      "shipping-coordination",
    ],
  },
  "automotive-parts": {
    lead: "Start with a part number and a drawing revision. We compare supplier proposals against the exact mounting points, material and vehicle application your team specifies.",
    families: [
      [
        "Machined parts",
        "Hubs, spacers and housings",
        "Identify mating dimensions, material grade and features requiring measurement records.",
      ],
      [
        "Mounting hardware",
        "Brackets, plates and fasteners",
        "Check hole position, thread and finish against a controlled drawing.",
      ],
      [
        "Interior trim",
        "Clips, covers and molded inserts",
        "Compare retention, texture and color against a reference assembly.",
      ],
    ],
    example: "600 mounting brackets, drawing B04",
    checklist: [
      [
        "Revision",
        "B04 replaces B03",
        "Confirm the quote and inspection sheet both cite B04. Mark the obsolete drawing as superseded.",
      ],
      [
        "Fit",
        "Two holes on 85 mm centers",
        "Check positions against the drawing datums using the agreed gauge.",
      ],
      [
        "Material",
        "Buyer-specified steel grade",
        "Match material records to lot identification and the order.",
      ],
      [
        "Finish",
        "Black coating with masked threads",
        "Inspect coverage at bends and check threads with the agreed gauge.",
      ],
      [
        "Traceability",
        "Lot code on each inner box",
        "Trace a sampled bracket back to the production and inspection record.",
      ],
    ],
    risk: "What if the supplier offers a visually identical part?",
    decision:
      "Request a dimensioned comparison, identify every change and send first articles to your engineer. Keep bulk production on hold until the responsible buyer approves fit and any required testing.",
    cost: "Separate fixture costs, tooling ownership, testing and per-part price. Compare the first production run and the repeat order independently.",
    faq: [
      [
        "Is a vehicle model name sufficient?",
        "Include the part reference, model year, variant and revision. Photos alone can miss different mount positions.",
      ],
      [
        "Who signs off on engineering suitability?",
        "Your engineering team retains design and application approval. We can coordinate supplier evidence, sample dispatch and agreed third-party tests.",
      ],
    ],
    related: ["factory-audit", "sample-management", "quality-inspection"],
  },
  "electronics-hardware": {
    lead: "Identify the exact revision, components and functional checks that define a passing unit. We coordinate prototype reviews and document proposed substitutions before assembly.",
    families: [
      [
        "Cable assemblies",
        "Harnesses, adapters and connectors",
        "Control pinout, connector keying, wire gauge and strain relief.",
      ],
      [
        "Enclosures",
        "Machined and molded housings",
        "Check board standoffs, port access and the fit of mating parts.",
      ],
      [
        "Electronic assemblies",
        "Control boards and connected devices",
        "Track component revisions, firmware and the test procedure for each variant.",
      ],
    ],
    example: "1,500 custom cable assemblies",
    checklist: [
      [
        "Build reference",
        "Harness drawing C2",
        "Check the job traveler against the latest drawing and approved parts list.",
      ],
      [
        "Connector",
        "Keyed six-position housing",
        "Confirm orientation and part marking against the approved mating connector.",
      ],
      [
        "Cable length",
        "800 mm between defined reference points",
        "Use the same endpoints on the drawing, sample and inspection record.",
      ],
      [
        "Function",
        "Pin mapping for each variant",
        "Request a continuity test log linked to the production lot and check for crossed connections.",
      ],
      [
        "Change control",
        "No unapproved terminals",
        "Record the manufacturer part number and route proposed alternatives for written review.",
      ],
    ],
    risk: "What happens when a component is unavailable?",
    decision:
      "Request the original and proposed part numbers, datasheets and affected quantities. Compare fit and function on a revised sample and record the buyer’s decision against the bill of materials.",
    cost: "Ask for tooling, test fixtures, engineering charges and recurring assembly cost on separate lines. Check whether component minimums leave unused stock.",
    faq: [
      [
        "Do I need to send the entire design?",
        "Start with the interface, operating conditions and a redacted drawing. Agree how controlled files will be handled before sharing full production data.",
      ],
      [
        "Can one test report cover several variants?",
        "Check the listed models, components and test scope. Ask the issuer or your specialist to confirm whether the variant is covered.",
      ],
    ],
    related: [
      "oem-odm-customization",
      "order-management",
      "quality-inspection",
    ],
  },
  "industrial-components": {
    lead: "Turn a drawing into comparable machining quotes. We ask factories to identify setup work, critical dimensions, outside processing and inspection evidence before cutting the first batch.",
    families: [
      [
        "Turned parts",
        "Shafts, bushings and threaded adapters",
        "Identify bearing fits, concentric features and thread requirements.",
      ],
      [
        "Milled parts",
        "Plates, housings and fixtures",
        "Define datums, hole locations, flatness and edge breaks.",
      ],
      [
        "Finished assemblies",
        "Fastened parts and subassemblies",
        "Agree on mating checks, coating allowances and traceability.",
      ],
    ],
    example: "300 CNC-machined aluminum housings",
    checklist: [
      [
        "Drawing",
        "Revision D with numbered features",
        "Confirm the drawing and model versions agree before programming.",
      ],
      [
        "Material",
        "6061-T6 requested",
        "Request a material certificate tied to the stock lot.",
      ],
      [
        "Critical bore",
        "20.00 ± 0.03 mm after finishing",
        "Request actual readings, instrument ID and the measurement stage for each sampled part.",
      ],
      [
        "Finish",
        "Clear anodizing with masked interfaces",
        "Review masking instructions and inspect mating surfaces after finishing.",
      ],
      [
        "First article",
        "Five pieces before the lot runs",
        "Compare the numbered report to the drawing and resolve exceptions before release.",
      ],
    ],
    risk: "Is the critical measurement taken before or after coating?",
    decision:
      "Define the measurement stage on the drawing. If a bore is checked only before finishing, request readings on finished parts before the buyer releases the balance of the order.",
    cost: "Compare programming and fixtures separately from cycle time. Ask whether deburring, surface treatment and dimension reports are included.",
    faq: [
      [
        "Can a 3D model replace the drawing?",
        "Include a controlled drawing for tolerances, material, finish and inspection notes that the model may not contain.",
      ],
      [
        "How do we manage outsourced finishing?",
        "Identify the finishing site, agree on incoming and outgoing checks and keep lot IDs linked through both steps.",
      ],
    ],
    related: ["factory-audit", "price-negotiation", "quality-inspection"],
  },
  "pet-supplies": {
    lead: "A harness needs to fit across sizes and keep its hardware secure. We compare webbing, fittings, adjustment ranges and packed variants before you approve an assortment.",
    families: [
      [
        "Collars & leads",
        "Flat collars, training leads and leash sets",
        "Specify webbing width, stitching pattern and clip material.",
      ],
      [
        "Harnesses",
        "Step-in and adjustable styles",
        "Check the usable chest range, buckle orientation and seam comfort.",
      ],
      [
        "Pet beds",
        "Removable covers, cushions and mats",
        "Review fill weight, zipper access and cover fit after washing.",
      ],
    ],
    example: "900 adjustable dog harnesses",
    checklist: [
      [
        "Size assortment",
        "300 each in S, M and L",
        "Measure minimum and maximum chest settings on each size.",
      ],
      [
        "Webbing",
        "20 mm for the medium sample",
        "Compare width, weave and edge finish with the approved sample for each variant.",
      ],
      [
        "Buckle",
        "Approved side-release model",
        "Check latch engagement and request evidence against the buyer’s agreed load test.",
      ],
      [
        "Seams",
        "Reinforced lead attachment",
        "Compare stitch pattern to the approved close-up and check for skipped stitches.",
      ],
      [
        "Label",
        "Size and color code per retail unit",
        "Scan sample labels against the assortment list before packing.",
      ],
    ],
    risk: "Could one approved size hide problems in the others?",
    decision:
      "Ask for a full size set. Check adjustment limits on the smallest and largest versions and confirm that changes in strap width are matched by the correct buckle.",
    cost: "Break the quote down by size, hardware and decoration. Check whether supplier minimums apply to each webbing color or the complete assortment.",
    faq: [
      [
        "Can I order matching leads and collars?",
        "Share a common color reference and request a set made from production materials. Compare the pieces together in daylight.",
      ],
      [
        "Does a buckle check establish load capacity?",
        "No. Agree on a test method and acceptance criteria with your product specialist and request the corresponding test evidence.",
      ],
    ],
    related: [
      "sample-management",
      "private-label-packaging",
      "quality-inspection",
    ],
  },
  "outdoor-sports": {
    lead: "Start with the conditions your gear will face. We translate packed size, weather exposure and use cycles into sample checks and supplier questions.",
    families: [
      [
        "Camping shelters",
        "Tents, tarps and sun shades",
        "Specify fabric, seam treatment, poles and packed dimensions.",
      ],
      [
        "Packs & dry bags",
        "Daypacks, stuff sacks and roll-top bags",
        "Compare closure design, seam construction and abrasion points.",
      ],
      [
        "Camp accessories",
        "Folding stools, straps and gear organizers",
        "Check moving joints, edge treatment and the contents of each kit.",
      ],
    ],
    example: "400 two-person camping tents",
    checklist: [
      [
        "Kit contents",
        "Inner tent, fly, poles, pegs and bag",
        "Build a complete sample from a sealed bag and compare the contents to the component list.",
      ],
      [
        "Fabric",
        "Approved coated fly material",
        "Match the mill reference and request the agreed water-resistance test record.",
      ],
      [
        "Seam tape",
        "All specified fly seams covered",
        "Inspect curves and junctions after pitching for lifting or missed sections.",
      ],
      [
        "Assembly",
        "Color-coded poles and matching sleeves",
        "Pitch and strike the tent using the supplied instructions. Record any interference.",
      ],
      [
        "Packed size",
        "Target 50 × 18 × 18 cm",
        "Repack the complete kit, then record dimensions and shipped weight.",
      ],
    ],
    risk: "Does a water-resistant fabric mean a dry tent?",
    decision:
      "Check the assembled shelter separately. A fabric test does not cover seam junctions, zippers or the fly opening. Agree on a pitched-sample rain trial and record where any water enters.",
    cost: "Compare complete kits with the same pole material, seam treatment and accessories. Packed volume can change freight cost even when unit weights are similar.",
    faq: [
      [
        "What should I send for a new design?",
        "Include a pitched sketch, dimensions, packed weight target and intended use. Identify which components can be adapted from an existing model.",
      ],
      [
        "How can we check a repeat order?",
        "Retain a complete approved kit and its component list. Compare production materials, seam details and a pitched unit against that reference.",
      ],
    ],
    related: [
      "product-sourcing",
      "oem-odm-customization",
      "quality-inspection",
    ],
  },
};
