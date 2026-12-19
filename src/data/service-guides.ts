import type { Matrix, QA } from "./industry-guides";

export type ServiceGuide = {
  problem: string;
  inputs: string[];
  scope: string[];
  example: string;
  findings: Matrix;
  decision: string;
  extras: string;
  faq: QA;
  next: string;
  industry: string;
};
export const serviceGuides: Record<string, ServiceGuide> = {
  "product-sourcing": {
    problem:
      "A catalog photo tells you little about what a factory will actually make at your volume. We turn your reference into one brief and ask each candidate to quote the same specification.",
    inputs: [
      "Reference photo or drawing and must-have features",
      "Trial quantity and projected repeat volume",
      "Target market, packing format and delivery point",
    ],
    scope: [
      "Separate fixed requirements from features you can change to reach a target cost. Mark open details for confirmation.",
      "Ask candidates to identify their own processes, minimums per variant and proposed substitutions. Record what each price leaves out.",
      "Compare offers on a common quantity and handover point. Flag any supplier that still needs a document check or sample.",
    ],
    example: "A first order of 1,000 cotton towels",
    findings: [
      [
        "Supplier A",
        "$2.40 each including woven label, minimum 1,000",
        "Request a wash sample at the specified weight.",
      ],
      [
        "Supplier B",
        "$2.25 plus $0.20 for each label, minimum 800",
        "Compare at $2.45 per finished piece.",
      ],
      [
        "Supplier C",
        "$2.15 each with a 3,000-piece minimum",
        "Ask about a trial run before shortlisting.",
      ],
    ],
    decision:
      "A has the lower comparable price at the trial quantity. Verify the supplier and approve a washed sample before placing the order.",
    extras:
      "Additional product families, sample costs and courier charges depend on the shortlist you choose.",
    faq: [
      [
        "How many quotations will I receive?",
        "We agree on a target and screening criteria before starting. If few factories meet the brief, we identify which constraint limits the search.",
      ],
      [
        "Can you work to a target cost?",
        "Yes. Give us the cost basis and destination. We can compare options such as stock colors or simpler packaging without changing the specification silently.",
      ],
    ],
    next: "supplier-verification",
    industry: "textiles-hospitality",
  },
  "supplier-verification": {
    problem:
      "The name on the marketplace listing, business license and invoice may differ. Before a deposit, establish who is selling, who will be paid and which questions still need an answer.",
    inputs: [
      "Chinese company name or business license",
      "Quotation or pro forma invoice with seller details",
      "Proposed payee name and any relationship you want checked",
    ],
    scope: [
      "Identify the company behind the sales contact and record the registration details available for review.",
      "Compare the quote, contracting party and named beneficiary. Identify any separate trading or export entity.",
      "Separate confirmed matches from explanations supplied by the seller. List what still requires independent confirmation.",
    ],
    example: "A factory quote with a different payee",
    findings: [
      [
        "Seller",
        "The license and quotation show the same Chinese legal name.",
        "Record the matching identity and document dates.",
      ],
      [
        "Beneficiary",
        "The invoice names a separate export company.",
        "Request evidence of its role and payment authority.",
      ],
      [
        "Production site",
        "The listed address is an office.",
        "Ask for a site address and a factory visit if capacity matters.",
      ],
    ],
    decision:
      "Hold the deposit while the beneficiary relationship is unresolved. Verify changes through an independently established contact channel.",
    extras:
      "A second legal entity, site visit or specialist review is scoped separately. A document review cannot guarantee performance or payment recovery.",
    faq: [
      [
        "Is a trading company a reason to reject a quote?",
        "A trading company may legitimately coordinate exports. Identify the manufacturer, seller and party responsible for defects before deciding.",
      ],
      [
        "What if bank details change?",
        "Pause payment. Have your finance team confirm the change with an established contact and recheck the written instruction.",
      ],
    ],
    next: "factory-audit",
    industry: "building-materials",
  },
  "factory-audit": {
    problem:
      "A showroom sample does not show who will make your order or whether the production line can meet your deadline. We plan the visit around the operations that matter to your product.",
    inputs: [
      "Factory address, contact and visit permission",
      "Product flow, expected order volume and due date",
      "Critical operations, quality concerns and buyer checklist",
    ],
    scope: [
      "Agree which lines, records and subcontracted steps to review. Confirm whether relevant production will be running during the visit.",
      "Trace a job through incoming materials, workstations, inspection and packing. Record observed equipment and any evidence the site cannot provide.",
      "Rank issues by their effect on your order. Assign a requested action and a way to verify that it was completed.",
    ],
    example: "Capacity review for a bag factory",
    findings: [
      [
        "Cutting",
        "Two cutting tables observed, one in use.",
        "Check the schedule against competing orders.",
      ],
      [
        "Embroidery",
        "The logo work goes to a second site.",
        "Request a first-off logo sample and named contact.",
      ],
      [
        "Final QC",
        "No record of strap load checks was available.",
        "Agree on the test and request a pilot record.",
      ],
    ],
    decision:
      "Approve a pilot only after the logo sample and strap checks are defined. A site visit describes conditions observed on the visit date.",
    extras:
      "The quote identifies travel, number of sites, visit duration and any return visit. Certification audits require a separately qualified provider.",
    faq: [
      [
        "Will I receive photos?",
        "We agree on the photo list and ask the factory for permission. Restricted areas and unavailable records are identified in the report.",
      ],
      [
        "Is this also an inspection of my finished order?",
        "A site audit reviews capability and controls. A separate product inspection checks the actual batch against your acceptance criteria.",
      ],
    ],
    next: "sample-management",
    industry: "bags-accessories",
  },
  "sample-management": {
    problem:
      "When several samples arrive without revision labels, it is easy to approve the wrong version. We track each change from the first reference to the sample released for production.",
    inputs: [
      "List of models, sizes and colors to sample",
      "Reference files and the details you want compared",
      "Sample delivery address and person authorized to approve",
    ],
    scope: [
      "Assign each requested version an ID and confirm the factory’s sample charge, materials and dispatch estimate.",
      "Link photos, measurements and tracking details to the correct sample. Consolidate your feedback into one revision list.",
      "Record the approved version, date and exceptions. Confirm who holds the matching production reference.",
    ],
    example: "Three versions of a glazed bowl",
    findings: [
      [
        "S01",
        "Rim size matches, glaze too dark.",
        "Send a lighter approved reference.",
      ],
      [
        "S02",
        "Glaze accepted, foot scratches the table.",
        "Ask the factory to smooth the foot ring.",
      ],
      [
        "S03",
        "Finish and foot accepted, packaging still open.",
        "Retain a matching pair and request a packed set.",
      ],
    ],
    decision:
      "Release S03 as the product reference only. Keep packaging approval separate until the packed sample has been checked.",
    extras:
      "Factories may charge for samples, molds, revised colors and freight. We identify these costs before requesting another round.",
    faq: [
      [
        "Can we approve from photos?",
        "Use photos for artwork position or obvious shape changes. Texture, color boundaries and fit usually need a physical reference.",
      ],
      [
        "What if production materials change?",
        "Record the proposed change against the approved sample ID and decide whether a new sample is needed before the factory proceeds.",
      ],
    ],
    next: "order-management",
    industry: "home-living",
  },
  "oem-odm-customization": {
    problem:
      "A small design change can require a new tool or alter how two parts fit together. We separate changes a factory can make to an existing model from work that needs a new prototype.",
    inputs: [
      "Controlled drawing or marked-up reference model",
      "Required interfaces, tolerances and intended use",
      "Prototype quantity, trial volume and design approval contact",
    ],
    scope: [
      "Identify the features that must stay fixed and the areas where an existing factory design might work.",
      "Ask for a change list covering tooling, fixtures, materials, test procedures and ownership terms.",
      "Define prototype acceptance points and who can authorize a pilot run. Keep revisions traceable back to the drawing.",
    ],
    example: "A custom electronics enclosure",
    findings: [
      [
        "Existing shell",
        "Board fits, but the charging port is offset.",
        "Request a marked-up interface drawing.",
      ],
      [
        "Machined pilot",
        "Port can be cut after molding for 50 samples.",
        "Quote machining and fixture costs separately.",
      ],
      [
        "New mold",
        "Supplier proposes a cavity change for volume.",
        "Clarify tool ownership and maintenance terms.",
      ],
    ],
    decision:
      "Check a machined pilot with the actual board before deciding whether the production volume justifies a mold change.",
    extras:
      "Engineering work, tooling, prototype builds and independent validation need a separate written scope.",
    faq: [
      [
        "What is the practical difference between OEM and ODM here?",
        "For a buyer-controlled design we start from your files. For a factory platform we first establish what can be changed and what rights come with it.",
      ],
      [
        "Can we restrict access to drawings?",
        "Begin with a redacted brief and decide which files can go to each candidate. Agree on confidentiality terms before sharing controlled files.",
      ],
    ],
    next: "sample-management",
    industry: "electronics-hardware",
  },
  "private-label-packaging": {
    problem:
      "Artwork that looks right on screen may fold across a seam or leave the wrong barcode on a variant. We connect each approved file to a physical package and a specific SKU.",
    inputs: [
      "Logo and print files with version numbers",
      "Product dimensions, sales channel and packaging limits",
      "SKU list, barcode assignments and language variants",
    ],
    scope: [
      "Map each SKU to its artwork, unit pack and carton markings. Confirm the physical dimensions with the factory.",
      "Review the dieline, folds and print method. Request a proof on the intended material where color matters.",
      "Inspect a packed sample for fit, placement and scan results. Record the signed proof and any final changes.",
    ],
    example: "Two sizes of a retail pet harness",
    findings: [
      [
        "Artwork",
        "The medium sleeve carries the small size code.",
        "Correct the linked file and generate another proof.",
      ],
      [
        "Print",
        "Green ink looks darker on uncoated paper.",
        "Approve a physical print reference.",
      ],
      [
        "Fit",
        "The buckle pushes against the display window.",
        "Move the tie point and check the packed sample.",
      ],
    ],
    decision:
      "Release print only after each SKU matches its physical proof and the updated sample fits the pack.",
    extras:
      "Separate dielines, print plates, proofs, inserts and packaging minimums from recurring packing charges.",
    faq: [
      [
        "Can an existing product take my brand?",
        "Ask the factory which decoration methods work on the surface and what minimum applies per design. Request a physical proof before the full run.",
      ],
      [
        "Who approves the wording on the label?",
        "Your team supplies and approves the final market-specific copy. We can coordinate placement checks and flag differences from the approved file.",
      ],
    ],
    next: "quality-inspection",
    industry: "pet-supplies",
  },
  "price-negotiation": {
    problem:
      "One supplier includes a fixture, another bills it separately, and a third bases its price on a larger order. We identify the real differences before asking for revised terms.",
    inputs: [
      "Current quotations and delivery terms",
      "First order and realistic reorder quantities",
      "Target cost and terms you will not change",
    ],
    scope: [
      "Put all offers on the same currency, quantity, specification and handover point. Highlight exclusions.",
      "Ask for price breaks and trade-offs on packaging, payment or order timing. Require explicit approval for any product change.",
      "Document the validity period, one-time charges, repeat unit price and unresolved terms for each offer.",
    ],
    example: "First run of 500 machined parts",
    findings: [
      [
        "Offer A",
        "$4.80 each plus a $350 fixture.",
        "First run totals $2,750.",
      ],
      [
        "Offer B",
        "$5.20 each with the fixture included.",
        "First run totals $2,600.",
      ],
      [
        "Repeat order",
        "A reuses the fixture at no extra charge.",
        "At 500 units A costs $200 less on the repeat run.",
      ],
    ],
    decision:
      "B costs $150 less initially. A costs $50 less across two equal runs if the fixture remains available and unit prices hold.",
    extras:
      "We agree which suppliers and revisions are in scope. Material changes or a new supplier search may need a new brief.",
    faq: [
      [
        "Can we keep the same quality while lowering cost?",
        "Freeze the required specification first. Ask for separate options on batch size, delivery windows or packing and review each change before acceptance.",
      ],
      [
        "Can you guarantee a discount?",
        "No. A useful outcome can be a clearer cost breakdown, a better payment milestone or a written limit on extra charges.",
      ],
    ],
    next: "order-management",
    industry: "industrial-components",
  },
  "order-management": {
    problem:
      "A promise to ship on Friday means little when the fabric has yet to arrive. We follow the work behind each milestone and bring exceptions to you while there are still options.",
    inputs: [
      "Purchase order and approved sample reference",
      "Factory contacts and milestones already agreed",
      "Shipment cutoff, escalation contact and reporting interval",
    ],
    scope: [
      "Build a dated plan for materials, production, inspection and handover. Identify the owner and evidence for each milestone.",
      "Request progress records against planned quantities. Separate material receipts, components made, finished goods and packed goods.",
      "Flag delays with a revised date, affected quantity and options. Record your instruction before changing the plan.",
    ],
    example: "A 1,000-bag order before a freight cutoff",
    findings: [
      [
        "Cutting",
        "1,000 panels completed on schedule.",
        "Confirm that all required components are available.",
      ],
      [
        "Assembly",
        "600 bags sewn, remaining zippers delayed.",
        "Request a confirmed arrival date and recovery plan.",
      ],
      [
        "Packing",
        "480 units boxed against a target of 700.",
        "Check whether a partial dispatch is worth the extra freight.",
      ],
    ],
    decision:
      "Keep the original booking provisional until the factory confirms the remaining assembly time and the inspection window.",
    extras:
      "The number of active purchase orders, suppliers, update frequency and any on-site work determine the workload.",
    faq: [
      [
        "Can we start after production begins?",
        "Yes. Send the current order, approved files and most recent factory update. We establish a starting position and identify missing evidence.",
      ],
      [
        "What if the supplier requests a material change?",
        "We record the new material, affected quantity and timing impact. Your written approval is required before we update the specification.",
      ],
    ],
    next: "quality-inspection",
    industry: "bags-accessories",
  },
  "quality-inspection": {
    problem:
      "Before releasing the balance, you need to know what was checked, which defects were found and what is still unresolved. We organize the inspection around your product and release criteria.",
    inputs: [
      "Purchase order, quantity by SKU and factory location",
      "Approved sample, measurements and defect definitions",
      "Batch readiness, sampling plan and shipping deadline",
    ],
    scope: [
      "Define the lot, sample selection, defect classes and acceptance rules with your team. Confirm which checks need fixtures or a laboratory.",
      "Select units across cartons and variants. Record measurements, function, workmanship and packing against the approved reference.",
      "Report the observed counts, supporting photos and any tests that could not be done. Agree on rework and a recheck before release.",
    ],
    example: "Pre-shipment check of 1,200 bowl sets",
    findings: [
      [
        "Sample coverage",
        "80 sets selected across 10 cartons under a buyer-defined plan.",
        "Record carton IDs and quantities by finish.",
      ],
      [
        "Workmanship",
        "Three chipped rims against a buyer limit of one affected set.",
        "Mark the check outside the agreed limit and attach close-ups.",
      ],
      [
        "Packing",
        "Two cartons missing a divider.",
        "Check the packing line and segregate affected cartons.",
      ],
    ],
    decision:
      "Recommend a hold. Request sorting, replacement and repacking evidence, then agree on a fresh inspection before release. The sample size and limits here are illustrative.",
    extras:
      "Inspector days, travel, special equipment, testing and repeat visits are quoted separately when applicable.",
    faq: [
      [
        "Does a passed sample guarantee the entire batch?",
        "No. A sample describes the units checked under the agreed plan. For critical characteristics, discuss whether individual checks or specialist tests are needed.",
      ],
      [
        "Can I use the report with my factory?",
        "Yes. Agree on the photo and measurement format so the supplier can locate affected units and document corrective work.",
      ],
    ],
    next: "shipping-coordination",
    industry: "home-living",
  },
  "cargo-consolidation": {
    problem:
      "Combining purchases can reduce separate pickups, but one late supplier can hold the entire shipment. We align ready dates, carton records and receiving instructions before freight is booked.",
    inputs: [
      "Supplier list, pickup addresses and ready dates",
      "Carton counts, weights and dimensions by purchase order",
      "Forwarder details, receiving window and final cutoff",
    ],
    scope: [
      "Collect packing lists in a common format and assign carton marks that identify the supplier and order.",
      "Agree where freight will be received, who counts it and what happens if goods arrive late or damaged.",
      "Match receipts to the expected quantities. Send discrepancies to suppliers and update the consolidated list before handover.",
    ],
    example: "Three purchase orders at one forwarder",
    findings: [
      [
        "Order A",
        "14 cartons expected, 14 received.",
        "Match labels and close the receipt.",
      ],
      [
        "Order B",
        "Eight cartons expected, seven received.",
        "Ask for proof of dispatch on the missing carton.",
      ],
      [
        "Order C",
        "Six cartons ready one day after cutoff.",
        "Compare a later booking with separate dispatch.",
      ],
    ],
    decision:
      "Only 21 of 28 cartons are confirmed at the warehouse. Decide whether to split the consignment before accepting storage or rebooking charges.",
    extras:
      "Receiving, repacking, storage and transport are third-party charges. Agree on responsibility for these costs before goods move.",
    faq: [
      [
        "Can fragile items travel with metal components?",
        "Ask the forwarder to review loading and separation. Specify stacking limits and use separate handling units where needed.",
      ],
      [
        "What if carton labels do not match?",
        "Quarantine the unidentified cartons with the receiving party and request photos and corrected supplier paperwork before including them.",
      ],
    ],
    next: "shipping-coordination",
    industry: "home-living",
  },
  "shipping-coordination": {
    problem:
      "A lower freight quote may stop at the port while another includes delivery to your warehouse. We compare the same route, service boundaries and chargeable quantity before you choose.",
    inputs: [
      "Pickup point and final delivery location",
      "Packing list, gross weight and cargo characteristics",
      "Cargo-ready date and required delivery window",
    ],
    scope: [
      "Confirm the named delivery point and cargo details. List special handling or documents the forwarder needs to review.",
      "Compare carrier cutoffs, routing, included local charges and quote validity. Identify estimates and charges payable at destination.",
      "Coordinate pickup and check shipment references against packing documents. Record handover and open actions.",
    ],
    example: "Two freight offers for 24 cartons",
    findings: [
      [
        "Route A",
        "$610 to destination terminal only.",
        "Request local handling and final delivery charges.",
      ],
      [
        "Route B",
        "$790 to warehouse excluding duties and taxes.",
        "Confirm delivery appointment and unloading terms.",
      ],
      [
        "Schedule",
        "Route A closes before final inspection.",
        "Request the next available departure and revised cost.",
      ],
    ],
    decision:
      "Compare both offers to the warehouse with the same exclusions. Keep time for inspection and any rework before confirming pickup.",
    extras:
      "Freight, insurance, brokerage, duties, taxes and destination charges depend on the carrier and agreed trade terms.",
    faq: [
      [
        "Can you compare air and sea options?",
        "Share the packed measurements and required delivery date. We can compare the estimated cost and timing for each feasible route.",
      ],
      [
        "Who handles import clearance?",
        "Confirm the importer and appointed customs broker before booking. We coordinate document handover with the parties you appoint.",
      ],
    ],
    next: "cargo-consolidation",
    industry: "outdoor-sports",
  },
  "dedicated-purchasing-agent": {
    problem:
      "When repeat orders span several factories, buying teams need a single view of open commitments, exceptions and upcoming decisions. We agree who follows each supplier and what requires your approval.",
    inputs: [
      "Active supplier list and recurring product families",
      "Typical monthly order volume and reporting needs",
      "Approval owners, spending limits and urgent escalation rules",
    ],
    scope: [
      "Map current purchase orders, approved references and contacts into a shared schedule. Define which decisions stay with your team.",
      "Maintain supplier follow-ups, report outstanding samples and flag upcoming shipping conflicts across orders.",
      "Review exceptions and unresolved actions at agreed intervals. Revisit supplier performance and next month’s priorities.",
    ],
    example: "Monthly review of three repeat suppliers",
    findings: [
      [
        "Textiles",
        "The next dye lot still needs shade approval.",
        "Buyer to review the new swatch before cutting.",
      ],
      [
        "Packaging",
        "Remaining box stock covers one production run.",
        "Request updated pricing before the reorder point.",
      ],
      [
        "Hardware",
        "Two orders share a freight window.",
        "Ask for a consolidated quote and common cutoff.",
      ],
    ],
    decision:
      "Prioritize the shade approval because it blocks production. Include the box reorder and freight options in the next buying review.",
    extras:
      "The monthly scope sets active suppliers, orders, review meetings and support hours. Field visits and additional work are agreed separately.",
    faq: [
      [
        "Can we start with one category?",
        "Yes. Choose a defined group of suppliers and a reporting cycle. Review the workload before adding more categories.",
      ],
      [
        "What happens at handover?",
        "Agree on the format for open orders, supplier contacts, approvals and unresolved issues so your team can take over without losing the history.",
      ],
    ],
    next: "order-management",
    industry: "textiles-hospitality",
  },
};
