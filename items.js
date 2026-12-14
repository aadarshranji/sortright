// Item catalogue: label used for CLIP zero-shot, the bin per rule set, and a tip.
// bins: R = recycling, G = organics (FOGO/compost), L = landfill/general, D = drop-off only (never kerbside)
export const ITEMS = [
  { label: 'plastic drink bottle', bin: { nsw: 'R', generic: 'R' }, tip: 'Empty it, lid on. In NSW, eligible bottles are worth 10c at a Return and Earn point.', kg: 0.03 },
  { label: 'aluminium drink can', bin: { nsw: 'R', generic: 'R' }, tip: 'Empty, do not crush flat (sorting machines read shape).', kg: 0.015 },
  { label: 'glass bottle or jar', bin: { nsw: 'R', generic: 'R' }, tip: 'Empty and lids off. Broken drinking glasses and window glass are NOT recyclable.', kg: 0.3 },
  { label: 'cardboard box', bin: { nsw: 'R', generic: 'R' }, tip: 'Flatten it and keep it dry. Wet cardboard jams sorting lines.', kg: 0.2 },
  { label: 'greasy pizza box', bin: { nsw: 'G', generic: 'L' }, tip: 'Grease ruins paper recycling. Clean lid can be torn off and recycled.', kg: 0.2 },
  { label: 'newspaper or office paper', bin: { nsw: 'R', generic: 'R' }, tip: 'Loose, not bagged. Shredded paper goes in organics or a paper bag.', kg: 0.1 },
  { label: 'takeaway coffee cup', bin: { nsw: 'L', generic: 'L' }, tip: 'The plastic lining makes it non-recyclable in most councils. Lid may be recyclable, check locally.', kg: 0.015 },
  { label: 'soft plastic bag or wrapper', bin: { nsw: 'L', generic: 'L' }, tip: 'Soft plastics tangle sorting machines. Never put them in recycling. Some supermarkets run drop-off trials.', kg: 0.01 },
  { label: 'plastic takeaway container', bin: { nsw: 'R', generic: 'R' }, tip: 'Rinse food off first. Hard plastic tubs are fine, black plastic often is not.', kg: 0.04 },
  { label: 'styrofoam packaging', bin: { nsw: 'L', generic: 'L' }, tip: 'Polystyrene is not kerbside recyclable. Some councils take clean blocks at drop-off.', kg: 0.02 },
  { label: 'food scraps', bin: { nsw: 'G', generic: 'G' }, tip: 'Food in landfill makes methane. Organics bin or home compost.', kg: 0.2 },
  { label: 'banana peel or fruit', bin: { nsw: 'G', generic: 'G' }, tip: 'Organics bin or compost.', kg: 0.1 },
  { label: 'garden leaves and grass clippings', bin: { nsw: 'G', generic: 'G' }, tip: 'Green bin. No plastic bags.', kg: 1 },
  { label: 'battery', bin: { nsw: 'D', generic: 'D' }, tip: 'NEVER in any bin. Lithium batteries start fires in trucks and depots. Use a battery drop-off point.', kg: 0.05 },
  { label: 'phone or laptop or electronics', bin: { nsw: 'D', generic: 'D' }, tip: 'E-waste: take to an e-waste collection point. Contains batteries and recoverable metals.', kg: 0.3 },
  { label: 'light bulb', bin: { nsw: 'D', generic: 'D' }, tip: 'Fluorescent bulbs contain mercury. Use a household chemical or lighting drop-off.', kg: 0.05 },
  { label: 'clothing or textiles', bin: { nsw: 'D', generic: 'D' }, tip: 'Donate if wearable, textile recycling drop-off if not. Clothes jam recycling machines.', kg: 0.4 },
  { label: 'disposable nappy', bin: { nsw: 'L', generic: 'L' }, tip: 'General waste only. Nappies are a top contaminant in recycling bins.', kg: 0.2 },
  { label: 'tissues or paper towel', bin: { nsw: 'G', generic: 'L' }, tip: 'Fibres too short to recycle. Organics if your council accepts them.', kg: 0.01 },
  { label: 'chip packet or foil-lined wrapper', bin: { nsw: 'L', generic: 'L' }, tip: 'Mixed plastic and foil layers cannot be separated.', kg: 0.01 },
  { label: 'aerosol can', bin: { nsw: 'R', generic: 'R' }, tip: 'Only when completely empty. Never pierce it.', kg: 0.06 },
  { label: 'milk carton', bin: { nsw: 'R', generic: 'R' }, tip: 'Empty and rinse. Lid on.', kg: 0.03 },
  { label: 'egg carton', bin: { nsw: 'R', generic: 'R' }, tip: 'Cardboard egg cartons recycle. Foam ones go to general waste.', kg: 0.03 },
  { label: 'paint tin', bin: { nsw: 'D', generic: 'D' }, tip: 'Paint is hazardous. Take it to a chemical or paint drop-off.', kg: 1 },
  { label: 'cigarette butt', bin: { nsw: 'L', generic: 'L' }, tip: 'General waste only. Never in drains, they wash straight to the ocean.', kg: 0.001 },
];

export const BINS = {
  R: { name: 'Recycling', color: '#f5c518', text: '#111' },
  G: { name: 'Organics', color: '#2e9b4f', text: '#fff' },
  L: { name: 'General waste', color: '#c0392b', text: '#fff' },
  D: { name: 'Drop-off only', color: '#2c3e50', text: '#fff' },
};

export const RULESETS = {
  nsw: 'Australia, 3-bin (red / yellow / green FOGO)',
  generic: 'Generic 3-stream (landfill / recycling / compost)',
};
