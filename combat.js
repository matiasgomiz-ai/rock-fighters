/* Rock Fighters 0.2: engine-independent combat timing helpers. */
'use strict';
const Combat = Object.freeze({
  framesPerSecond: 60,
  approach(current, target, step) {
    return current < target ? Math.min(target,current+step) : Math.max(target,current-step);
  },
  walkFrame(distance, direction) {
    const index = Math.floor(distance / 14) % 8;
    return direction < 0 ? (8-index)%8 : index;
  },
  impact(kind, blocked) {
    return blocked ? {freeze:3, shake:2} : kind === 'special' ? {freeze:9, shake:12} : kind === 'kick' ? {freeze:6, shake:8} : {freeze:4, shake:5};
  },
  attackPhase(time, active, duration) {
    return time < active-3 ? 'windup' : time <= active+4 ? 'strike' : time < duration-5 ? 'recovery' : 'ready';
  },
  comboDamage(base, count) {
    return Math.max(1, Math.round(base * Math.max(.65, 1-.08*Math.max(0,count-1))));
  }
});
