export const scriptExamples = {
  rotate: {
    name: "Rotate Smoothly",
    code: `object.rotation[1] += 45 * dt;
object`,
    description: "Makes object spin around Y axis"
  },
  bounce: {
    name: "Bounce Up and Down",
    code: `const time = Date.now() / 1000;
object.position[1] = Math.sin(time * 2) * 2;
object`,
    description: "Smooth bouncing animation"
  },
  colorCycle: {
    name: "Color Cycle",
    code: `const time = Date.now() / 2000;
const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00'];
const index = Math.floor(time % colors.length);
object.color = colors[index];
object`,
    description: "Cycles through RGB colors"
  },
  grow: {
    name: "Pulse Scale",
    code: `const time = Date.now() / 1000;
const scale = 1 + Math.sin(time * 2) * 0.3;
object.scale[0] = scale;
object.scale[1] = scale;
object.scale[2] = scale;
object`,
    description: "Makes object pulse in and out"
  },
  enemyPatrol: {
    name: "Enemy Patrol",
    code: `const time = Date.now() / 1000;
object.position[0] = Math.sin(time) * 5;
object.position[2] = Math.cos(time * 0.5) * 3;
// Fire projectiles every 2 seconds
if (Math.floor(time * 2) % 2 === 0) {
  game.fire(40, 15);
}
object`,
    description: "Simple enemy with patrol and firing"
  },
  healthPotion: {
    name: "Health Recovery on Touch",
    code: `// When nearby object approaches, heal it
const nearbyObjects = world.objects.filter(obj => {
  const dist = world.getDistance(object.position, obj.position);
  return dist < 2 && obj.id !== object.id;
});

if (nearbyObjects.length > 0) {
  game.heal(50);
}
object`,
    description: "Heals objects that touch it"
  },
  damageZone: {
    name: "Damage Zone",
    code: `// Damage objects that enter
world.objects.forEach(obj => {
  const dist = world.getDistance(object.position, obj.position);
  if (dist < 3 && obj.id !== object.id) {
    game.takeDamage(10);
  }
});
object`,
    description: "Damages nearby objects"
  },
  randomWalk: {
    name: "Random Walk",
    code: `const seed = object.id.charCodeAt(0);
const time = Date.now() / 1000;
const noise = Math.sin(time * seed + seed) * 2;
object.position[0] = noise * Math.cos(time * 0.5);
object.position[2] = noise * Math.sin(time * 0.5);
object`,
    description: "Wanders randomly"
  }
};

export function ScriptExamplesPanel() {
  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {Object.entries(scriptExamples).map(([key, example]) => (
        <div key={key} className="bg-slate-700/30 rounded-lg p-3 border border-slate-600/50 hover:border-blue-500/50 cursor-pointer transition">
          <h4 className="font-semibold text-white text-sm">{example.name}</h4>
          <p className="text-xs text-slate-400 mt-1">{example.description}</p>
          <code className="text-xs text-green-300 mt-2 block font-mono truncate">{example.code.split('\n')[0]}...</code>
        </div>
      ))}
    </div>
  );
}
