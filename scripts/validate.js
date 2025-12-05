const items = require('./data/items.json');
const fusions = require('./data/fusions.json');

const starters = ['proton', 'electron', 'neutron', 'energy', 'photon'];

console.log('=== GAME VALIDATION ===\n');

// 1. Check starter items
console.log('1. STARTER ITEMS:');
starters.forEach((id) => {
    const item = items.find((i) => i.id === id);
    if (item) {
        console.log(`  ✅ ${item.name} - ${item.iconFallback}`);
    } else {
        console.log(`  ❌ Missing: ${id}`);
    }
});

// 2. Total counts
console.log('\n2. TOTAL COUNTS:');
console.log(`  Items: ${items.length}`);
console.log(`  Fusions: ${fusions.length}`);
console.log(`  Starters: ${starters.length}`);

// 3. Tier distribution
console.log('\n3. TIER DISTRIBUTION:');
const tierCounts = {};
items.forEach((i) => {
    tierCounts[i.tier] = (tierCounts[i.tier] || 0) + 1;
});
Object.keys(tierCounts)
    .sort()
    .forEach((t) => {
        console.log(`  Tier ${t}: ${tierCounts[t]} items`);
    });

// 4. Check reachability
console.log('\n4. REACHABILITY CHECK:');
const canCreate = new Set(starters);
let changed = true;
let iterations = 0;
while (changed) {
    changed = false;
    fusions.forEach((f) => {
        if (
            canCreate.has(f.a) &&
            canCreate.has(f.b) &&
            !canCreate.has(f.result)
        ) {
            canCreate.add(f.result);
            changed = true;
        }
    });
    iterations++;
}
const unreachable = items.filter((i) => !canCreate.has(i.id));
if (unreachable.length > 0) {
    console.log(`  ❌ Unreachable items (${unreachable.length}):`);
    unreachable.forEach((i) => console.log(`     - ${i.name} (${i.id})`));
} else {
    console.log(`  ✅ All items are reachable!`);
    console.log(`  ℹ️  Computed in ${iterations} iterations`);
}

// 5. Check for missing icons
console.log('\n5. ICON CHECK:');
const missingIcons = items.filter((i) => !i.icon || !i.iconFallback);
if (missingIcons.length > 0) {
    console.log(`  ⚠️  Items with missing icon data (${missingIcons.length}):`);
    missingIcons.forEach((i) => console.log(`     - ${i.name} (${i.id})`));
} else {
    console.log(`  ✅ All items have icon paths and fallbacks`);
}

// 6. Check for duplicate fusions
console.log('\n6. DUPLICATE CHECK:');
const seen = new Map();
const duplicates = [];
fusions.forEach((f, idx) => {
    const key1 = `${f.a}+${f.b}=${f.result}`;
    const key2 = `${f.b}+${f.a}=${f.result}`;
    if (seen.has(key1)) {
        duplicates.push({ idx, fusion: key1 });
    } else {
        seen.set(key1, idx);
        seen.set(key2, idx);
    }
});
if (duplicates.length > 0) {
    console.log(`  ⚠️  Duplicate fusions found (${duplicates.length}):`);
    duplicates.forEach((d) => console.log(`     - ${d.fusion}`));
} else {
    console.log(`  ✅ No duplicate fusions`);
}

console.log('\n=== VALIDATION COMPLETE ===\n');
