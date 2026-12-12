// The walking people. One figure is drawn from five views (front, three-quarter front, side,
// three-quarter back, back); the three that look sideways are mirrored for the left, which gives
// the eight directions: up, down, left, right and the four diagonals.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};

(function () {
  const A = TT.art, { shade, grad, rr, circle, ell, line, poly } = A.draw;
  const FACING = {
    down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0],
    'down-left': [-1, 1], 'down-right': [1, 1], 'up-left': [-1, -1], 'up-right': [1, -1],
  };
  const INK = 'rgba(52,32,20,.85)';
  const SHOE = '#2f2b33';

  // (x, y) is the point between the feet. walk > 0 animates the walk; time (ms) drives breathing and blinking.
  A.char = function (c, look, x, y, dir, walk, time) {
    const [fx, fy] = FACING[dir] || FACING.down;
    if (look.animal === 'cat') return cat(c, look, x, y, fx, fy, walk, time);
    if (look.animal === 'dog') return dog(c, look, x, y, fx, fy, walk, time);
    // look.size: a small child (VT01's Bong and Tun) is drawn smaller than the detective
    const s = look.size || (look.adult ? 1.14 : look.tall ? 1.04 : 0.94);
    const back = fy < 0, side = fy === 0;
    const t = side ? 1 : fx ? 0.55 : 0;                    // how far the body is turned to the side
    const sw = walk ? Math.sin(walk) : 0;                    // -1..1 through one stride
    const bob = walk ? Math.abs(Math.cos(walk)) * 2 : Math.sin(time / 620 + x * 0.05) * 0.8;
    const tw = 32 - 9 * t;                                    // torso width
    const hair = look.hair, hairD = shade(hair, -0.12), hairL = shade(hair, 0.16);

    c.save(); c.translate(x, y); c.scale(fx < 0 ? -s : s, s);   // from here on the figure faces right or straight
    ell(c, 0, 0, 19, 6.5, 'rgba(25,18,10,.24)');

    // ---- legs: they swing along the way the figure faces, and lift as they come forward
    const hip = 7 * (1 - t * 0.72);
    const leg = sgn => {
      const a = sgn * sw, fxo = sgn * hip + a * 7.5 * t, lift = Math.max(0, a) * 4.2 + (back ? 0 : 0);
      const col = sgn < 0 && t ? shade(look.pants, -0.08) : look.pants;
      line(c, [sgn * hip * 0.9, -19, fxo, -7 - lift], col, 10.5);
      rr(c, fxo - 6.2 + t * 1.5, -8 - lift, 12.4 + t * 3.5, 7.5, 3.6, SHOE);
      if (!back) rr(c, fxo - 4 + t * 4.5, -7.2 - lift, 6, 2.2, 1, 'rgba(255,255,255,.28)');
    };
    leg(-1); leg(1);

    c.translate(t * 1, -bob);

    // ---- arms: opposite to the legs. In side views the far arm goes behind the body.
    const arm = sgn => {
      const a = -sgn * sw, sx = sgn < 0 ? -(tw / 2 + 0.5) * (1 - t) - t : (tw / 2 + 0.5) * (1 - t * 0.3) - (t >= 1 ? 8 : 0);
      const hx = sx + a * 8 * t + sgn * 1.2 * (1 - t), hy = -22.5 - Math.abs(a) * 1.5 * t + a * 2.4 * (1 - t) * (back ? -1 : 1);
      line(c, [sx, -40, hx, hy], INK, 10.6); line(c, [sx, -40, hx, hy], sgn > 0 && t ? shade(look.shirt, -0.09) : look.shirt, 8.2);
      circle(c, hx, hy + 1.2, 4.7, look.skin, INK, 1.4);
      if (look.detective && sgn < 0 && !back) {            // the detective's magnifying glass
        const k = t ? 1 : -1;                               // held out in front
        line(c, [hx + k, hy + 1, hx + 6 * k, hy - 6], '#7a5a3a', 3.4);
        circle(c, hx + 9.5 * k, hy - 11, 6.4, 'rgba(190,230,250,.55)', '#f3e3a6', 2.6); circle(c, hx + 9.5 * k - 2, hy - 13, 1.6, 'rgba(255,255,255,.9)');
      }
    };
    const pack = look.backpack;
    if (pack && !back && t) {                                // the backpack shows behind a turned body
      rr(c, -tw / 2 - 10 * t, -45, 13 + 5 * t, 27, 6, grad(c, -45, -18, [pack, shade(pack, -0.14)]), INK, 1.6);
      rr(c, -tw / 2 - 10 * t + 2.5, -33, 7 + 3 * t, 9, 3, shade(pack, -0.12));
    }
    if (t) arm(1);
    if (!back) {                                             // long hair hangs behind the head and shoulders
      const bx = t * 1.6 - t * 5;
      if (look.style === 'long') rr(c, bx - 21, -69, 42 - t * 4, 41, 13, hairD, INK, 1.4);
      if (look.style === 'bob') rr(c, bx - 21.5, -69, 43 - t * 4, 30, 13, hairD, INK, 1.4);
    }
    if (look.style === 'pony' && !back && t < 1) pony(c, t ? -13 : 16.5, -63, hair, hairD);

    // ---- body
    rr(c, -tw / 2 + 2, -25, tw - 4, 10, 4.5, look.pants);
    rr(c, -tw / 2, -46, tw, 28, 9.5, grad(c, -46, -18, [shade(look.shirt, 0.05), look.shirt, shade(look.shirt, -0.1)]), INK, 1.6);
    if (!back) {
      const cx = t * 5.5;                                    // where the front of the chest is
      poly(c, [cx - 5.5, -46, cx, -39.5, cx + 5.5, -46], look.skin);
      line(c, [cx - 6.5, -45.5, cx, -39, cx + 6.5, -45.5], shade(look.shirt, 0.2), 2.4);
      if (look.apron) {
        rr(c, cx - 9.5 + t * 2, -41, 19 - t * 7, 22, 4, look.apron, 'rgba(90,70,50,.4)', 1.2);
        rr(c, cx - 4.5 + t * 2, -33, 9 - t * 2, 6, 2, shade(look.apron, -0.08)); circle(c, cx + 4 - t, -24, 2, '#e2736b');
      }
      if (pack && !t) { rr(c, -tw / 2 + 1.5, -45, 4.5, 21, 2, pack); rr(c, tw / 2 - 6, -45, 4.5, 21, 2, pack); }
      if (look.detective) line(c, [cx - tw / 2 + 4, -44.5, cx + tw / 2 - 5 - t * 5, -20.5], '#7a5a3a', 3);
    } else {
      line(c, [-t * 3, -44, -t * 3, -22], 'rgba(0,0,0,.07)', 2);
      if (pack) {
        const px = -t * 5;
        rr(c, px - 12.5, -45.5, 25, 27, 6.5, grad(c, -45.5, -18.5, [shade(pack, 0.06), shade(pack, -0.12)]), INK, 1.6);
        rr(c, px - 8, -33, 16, 10.5, 3, shade(pack, -0.14), 'rgba(0,0,0,.25)', 1); line(c, [px - 4, -45.5, px + 4, -45.5], shade(pack, -0.3), 3.2);
      }
    }
    if (!t) arm(1);
    arm(-1);

    // ---- head
    const hx = t * 1.6 + (back ? -t * 1.2 : 0), hy = -61, R = 19.2;
    if (!back) {
      if (!t) { circle(c, hx - R + 0.6, hy + 2.5, 4.2, look.skin, INK, 1.4); circle(c, hx + R - 0.6, hy + 2.5, 4.2, look.skin, INK, 1.4); }
    }
    ell(c, hx, hy, R, R - 0.9, look.skin, INK, 1.7);

    if (back) {
      // seen from behind: all hair; a three-quarter back view leaves a little cheek and an ear
      if (t) circle(c, hx + R - 3.5, hy + 3, 4, look.skin, INK, 1.3);
      const bx = hx - t * 2.6;
      if (look.style === 'long') rr(c, bx - 21, hy - 12, 42, 46, 14, hair, INK, 1.5);
      else if (look.style === 'bob') rr(c, bx - 21.5, hy - 12, 43, 35, 14, hair, INK, 1.5);
      ell(c, bx, hy - 1.2, R + 0.9, R - 0.2, hair, INK, 1.6);
      c.beginPath(); c.arc(bx - 3, hy - 4, 12.5, Math.PI * 1.1, Math.PI * 1.55); c.strokeStyle = hairL; c.lineWidth = 2.6; c.lineCap = 'round'; c.stroke();
      if (look.style === 'pony') pony(c, bx - 1, hy - 4, hair, hairD, true);
      if (look.style === 'pigtails') { pig(c, bx - 14, hy - 2, hair, hairD, false, true); pig(c, bx + 14, hy - 2, hair, hairD, true, true); }
      if (look.style === 'spiky') spikes(c, bx, hy, hair);
    } else {
      // ---- face. Features slide towards the side the figure is turned to.
      const blink = ((time / 1000 + (x % 97) * 0.37) % 4.3) < 0.13;
      const ex = t * 8.6, eyeY = hy + 2.2;
      const eye = (px, k) => {
        if (blink) { line(c, [px - 2.6 * k, eyeY + 1, px + 2.6 * k, eyeY + 1], '#2b1d16', 1.8); return; }
        ell(c, px, eyeY, 2.9 * k, 4.3, '#2b1d16'); circle(c, px - 0.8 * k, eyeY - 1.7, 1.25, '#fff');
      };
      if (t < 1) { eye(hx - 7.4 + ex, 1 - t * 0.12); line(c, [hx - 10.4 + ex, hy - 5.8, hx - 4.6 + ex, hy - 6.6], hairD, 1.7); }
      eye(hx + 7.4 + ex * 0.62, 1 - t * 0.3); if (t < 1) line(c, [hx + 4.8 + ex * 0.62, hy - 6.6, hx + 10.2 + ex * 0.62, hy - 5.8], hairD, 1.7);
      if (t >= 1) { ell(c, hx + R - 0.2, hy + 4.6, 2.3, 2.6, look.skin); line(c, [hx + 9.5, hy - 6, hx + 14.5, hy - 6.6], hairD, 1.7); }
      circle(c, hx + 12.4 + ex * 0.35, hy + 8.2, 3.2, 'rgba(238,110,100,.3)');
      if (t < 1) circle(c, hx - 12.4 + ex * 1.1, hy + 8.2, 3.2, 'rgba(238,110,100,.3)');
      const mx = hx + ex * 1.15;
      if (look.moustache) rr(c, mx - 8 + t * 4.5, hy + 7.4, 16 - t * 7, 4.4, 2.2, hair);
      else if (t >= 1) line(c, [hx + 11, hy + 10.6, hx + 15.5, hy + 10], '#8a4a3a', 1.8);
      else { c.beginPath(); c.arc(mx, hy + 7.4, 4.6, 0.18 * Math.PI, 0.82 * Math.PI); c.strokeStyle = '#8a4a3a'; c.lineWidth = 1.9; c.lineCap = 'round'; c.stroke(); }
      if (look.glasses) {
        const g = (px, w) => rr(c, px - w / 2, hy - 3.4, w, 10.4, 3.4, 'rgba(255,255,255,.34)', '#22262e', 1.7);
        if (t >= 1) { g(hx + 10.4, 10); line(c, [hx + 5.4, hy + 0.6, hx - 4, hy - 0.6], '#22262e', 1.6); }
        else { g(hx - 7.4 + ex, 12.6 - t * 2); g(hx + 7.4 + ex * 0.62, 12.6 - t * 5); line(c, [hx - 1 + ex, hy + 1, hx + 1.6 + ex * 0.7, hy + 1], '#22262e', 1.6); }
      }

      if (t) {                                               // the ear, at the back of a turned head
        const ear = t >= 1 ? hx - 5 : hx - R + 2.2;
        ell(c, ear, hy + 3.6, 2.9, 4, shade(look.skin, -0.05));
        c.beginPath(); c.ellipse(ear, hy + 3.6, 2.9, 4, 0, Math.PI * 0.45, Math.PI * 1.55); c.strokeStyle = 'rgba(110,65,45,.7)'; c.lineWidth = 1.3; c.stroke();
      }

      // ---- hair over the forehead: a cap from the back of the head round to the brow
      const a0 = Math.PI * (1.02 - 0.27 * t), a1 = Math.PI * (1.98 - 0.13 * t), r2 = R + 1;
      const x1 = hx + Math.cos(a1) * r2, y1 = hy + Math.sin(a1) * (r2 - 0.9), x0 = hx + Math.cos(a0) * r2, y0 = hy + Math.sin(a0) * (r2 - 0.9);
      c.beginPath(); c.ellipse(hx, hy, r2, r2 - 0.9, 0, a0, a1);
      c.quadraticCurveTo(hx + 12 + t * 4, hy - 13 - t, hx + 3 + t * 7, hy - 7.4);
      c.quadraticCurveTo(hx - 5 + t * 3, hy - 12.5, hx - 11 + t * 6, hy - 6.4 + t * 2);
      c.quadraticCurveTo(hx - 17 + t * 5, hy - 5 + t * 6, x0, y0);
      c.closePath(); c.fillStyle = hair; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke();
      void x1; void y1;
      c.beginPath(); c.arc(hx - 3, hy - 3.5, 13, Math.PI * 1.12, Math.PI * 1.52); c.strokeStyle = hairL; c.lineWidth = 2.6; c.lineCap = 'round'; c.stroke();
      if (look.style === 'spiky') spikes(c, hx, hy, hair);
      if (look.style === 'pony' && t >= 1) pony(c, hx - 15, hy - 5, hair, hairD);
      // two short pigtails, a yellow hair tie on one only (VT01: Bống lost the other one)
      if (look.style === 'pigtails') { if (t) pig(c, hx - 15, hy - 3, hair, hairD, false); else { pig(c, hx - R - 1, hy - 3, hair, hairD, true); pig(c, hx + R + 1, hy - 3, hair, hairD, false); } }
    }

    if (look.style === 'bun') { const bx = hx - (back ? 0 : t * 7); circle(c, bx, hy - 21.5, 8.6, hair, INK, 1.5); circle(c, bx - 2.5, hy - 24, 2.6, hairL); }
    if (look.headband) { rr(c, hx - R + 0.6, hy - 11.6, R * 2 - 1.2, 5.6, 2.6, look.headband, 'rgba(90,90,90,.5)', 1); if (back) { line(c, [hx - 2, hy - 7, hx - 6, hy + 2], look.headband, 3); line(c, [hx + 1, hy - 7, hx + 3, hy + 3], look.headband, 3); } }
    if (look.hat) hat(c, look, hx, hy, R, t, back);
    c.restore();
  };

  // A cat that walks: seen from the side (or from behind / the front, smaller turns), tail up.
  function cat(c, look, x, y, fx, fy, walk, time) {
    const fur = look.fur || '#e8973a', dark = shade(fur, -0.25), light = '#fff7ea';
    const sw = walk ? Math.sin(walk * 1.4) : 0, bob = walk ? Math.abs(Math.cos(walk * 1.4)) * 1.5 : Math.sin(time / 700) * 0.5;
    c.save(); c.translate(x, y); c.scale(fx < 0 ? -1 : 1, 1);
    ell(c, 0, 0, 20, 5, 'rgba(25,18,10,.24)');
    if (fx === 0) {                               // seen from the front or the back: a round shape
      ell(c, 0, -12 - bob, 12, 11, fur, INK, 1.4);
      circle(c, 0, -26 - bob, 9.5, fur, INK, 1.4);
      poly(c, [-8, -31 - bob, -6, -39 - bob, -2, -33 - bob], fur, INK, 1.2); poly(c, [8, -31 - bob, 6, -39 - bob, 2, -33 - bob], fur, INK, 1.2);
      if (fy > 0) { circle(c, -3.5, -27 - bob, 1.4, '#2a2a2a'); circle(c, 3.5, -27 - bob, 1.4, '#2a2a2a'); ell(c, 0, -23 - bob, 2, 1.3, '#f08aa8'); ell(c, 0, -14 - bob, 6, 6, light); }
      else line(c, [6, -10, 14, -24 - bob, 10, -32 - bob], dark, 4.5);
    } else {                                      // from the side, facing right
      line(c, [-14, -14 - bob, -22, -26 - bob + sw * 2, -18, -34 - bob], dark, 4.8);
      for (const [lx, k] of [[-9, 1], [-5, -1], [7, -1], [11, 1]]) line(c, [lx, -9 - bob, lx + k * sw * 4, -1], k > 0 ? fur : dark, 4.2);
      ell(c, 0, -14 - bob, 16, 8.5, fur, INK, 1.4);
      for (const sx of [-8, -2, 4]) line(c, [sx, -21 - bob, sx + 2, -15 - bob], dark, 2);
      circle(c, 15, -22 - bob, 8.5, fur, INK, 1.4);
      poly(c, [10, -27 - bob, 11, -35 - bob, 15, -29 - bob], fur, INK, 1.2); poly(c, [17, -29 - bob, 21, -35 - bob, 21, -26 - bob], fur, INK, 1.2);
      circle(c, 18.5, -23 - bob, 1.4, '#2a2a2a'); ell(c, 22.8, -20 - bob, 1.6, 1.1, '#f08aa8'); ell(c, 14, -17 - bob, 5, 3.5, light);
    }
    c.restore();
  }

  // A village dog that walks: like the cat but bigger, with a long snout, soft ears and a curled tail.
  function dog(c, look, x, y, fx, fy, walk, time) {
    const fur = look.fur || '#e0b040', dark = shade(fur, -0.25), light = '#fbf0d6', collar = look.collar || '#d6362b';
    const sw = walk ? Math.sin(walk * 1.4) : 0, bob = walk ? Math.abs(Math.cos(walk * 1.4)) * 1.5 : Math.sin(time / 700) * 0.5;
    const wag = Math.sin(time / 140) * 3;
    c.save(); c.translate(x, y); c.scale(fx < 0 ? -1 : 1, 1);
    ell(c, 0, 0, 24, 6, 'rgba(25,18,10,.24)');
    if (fx === 0) {                               // seen from the front or the back
      for (const lx of [-7, 7]) line(c, [lx, -12 - bob, lx, -1], fur, 5.5);
      ell(c, 0, -17 - bob, 13, 12, fur, INK, 1.4);
      if (fy > 0) {
        circle(c, 0, -34 - bob, 11, fur, INK, 1.4);
        ell(c, -10, -36 - bob, 4, 7, dark, INK, 1.1); ell(c, 10, -36 - bob, 4, 7, dark, INK, 1.1);
        ell(c, 0, -29 - bob, 6, 4.5, light); circle(c, 0, -31 - bob, 2, '#2a2a2a');
        circle(c, -4.5, -36 - bob, 1.5, '#2a2a2a'); circle(c, 4.5, -36 - bob, 1.5, '#2a2a2a');
        ell(c, 0, -15 - bob, 7, 7, light);
        rr(c, -8, -25 - bob, 16, 3.5, 1.5, collar);
      } else {
        line(c, [0, -24 - bob, 4 + wag, -34 - bob, 0, -38 - bob], dark, 4.5);
        circle(c, 0, -34 - bob, 10, fur, INK, 1.4);
      }
    } else {                                      // from the side, facing right
      line(c, [-17, -18 - bob, -22 + wag, -30 - bob, -16, -32 - bob], fur, 5);
      for (const [lx, k] of [[-12, 1], [-8, -1], [9, -1], [13, 1]]) line(c, [lx, -11 - bob, lx + k * sw * 4.5, -1], k > 0 ? fur : dark, 4.8);
      ell(c, 0, -17 - bob, 19, 9.5, fur, INK, 1.4);
      ell(c, -2, -13 - bob, 11, 4, light);
      circle(c, 18, -27 - bob, 9, fur, INK, 1.4);
      ell(c, 26, -24 - bob, 7, 4.5, light, INK, 1.1); circle(c, 32, -25 - bob, 1.8, '#2a2a2a');
      ell(c, 14, -27 - bob, 4, 7.5, dark, INK, 1.1);
      circle(c, 21, -30 - bob, 1.5, '#2a2a2a');
      line(c, [12, -20 - bob, 16, -22 - bob], collar, 3.5);
    }
    c.restore();
  }

  // A short pigtail hanging from (x, y); tie: a small yellow hair tie at the top.
  function pig(c, x, y, hair, dark, tie, behind) {
    c.beginPath(); c.moveTo(x - 4, y); c.quadraticCurveTo(x - 7, y + 9, x - 2.5, y + 17); c.quadraticCurveTo(x + 1, y + 20, x + 3, y + 16); c.quadraticCurveTo(x + 6.5, y + 8, x + 4, y); c.closePath();
    c.fillStyle = behind ? hair : dark; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke();
    if (tie) rr(c, x - 4.5, y - 1, 9, 4, 2, '#f2c230', 'rgba(120,90,10,.6)', 1);
  }
  function pony(c, x, y, hair, dark, behind) {
    c.beginPath(); c.moveTo(x - 4.5, y); c.quadraticCurveTo(x - 10, y + 15, x - 3.5, y + 29); c.quadraticCurveTo(x + 2, y + 33, x + 4, y + 27); c.quadraticCurveTo(x + 9, y + 14, x + 4.5, y); c.closePath();
    c.fillStyle = behind ? hair : dark; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.stroke();
    rr(c, x - 5, y - 1.5, 10, 4.6, 2, '#f08aa8', 'rgba(120,40,70,.5)', 1);
  }
  function spikes(c, hx, hy, hair) {
    c.beginPath();
    for (let i = -2; i <= 2; i++) { c.moveTo(hx + i * 7.6 - 5.4, hy - 14.5 + Math.abs(i) * 2); c.lineTo(hx + i * 8.6 + i * 1.5, hy - 28.5 + Math.abs(i) * 3.2); c.lineTo(hx + i * 7.6 + 5.4, hy - 14.5 + Math.abs(i) * 2); }
    c.closePath(); c.fillStyle = hair; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.4; c.lineJoin = 'round'; c.stroke();
    rr(c, hx - 17, hy - 17, 34, 6, 3, hair);
  }
  // A cap with a peak pointing the way the figure faces. The guard's cap carries a badge.
  function hat(c, look, hx, hy, R, t, back) {
    const col = look.hat, d = shade(col, -0.14);
    if (!back) {
      if (t >= 1) rr(c, hx + 6, hy - 10.6, 24, 6.4, 3.2, d, INK, 1.4);
      else rr(c, hx - 15.5 + t * 14, hy - 10.4, 31 - t * 3, 6.6, 3.3, d, INK, 1.4);
    }
    c.beginPath(); c.arc(hx - (back ? 0 : t * 1.5), hy - 6.4, R + 1.6, Math.PI * 1.0, Math.PI * 2.0); c.closePath();
    c.fillStyle = grad(c, hy - 28, hy - 6, [shade(col, 0.1), col]); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke();
    rr(c, hx - R - 1 - (back ? 0 : t * 1.5), hy - 11, R * 2 + 2, 4.6, 2, d);
    if (look.detective) { circle(c, hx - (back ? 0 : t * 1.5), hy - 27, 2.6, d, INK, 1.2); line(c, [hx - 9, hy - 22, hx - 5, hy - 12], 'rgba(255,255,255,.14)', 3); line(c, [hx + 3, hy - 25, hx + 5, hy - 12], 'rgba(0,0,0,.1)', 3); }
    else if (!back) circle(c, hx + t * 11, hy - 16.5, 3.4, '#f1cf73', '#8a6a1c', 1.2);
  }
})();
