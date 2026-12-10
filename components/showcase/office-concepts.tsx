// The six office-style concepts. Each function draws one isometric room with the Scene toolkit in office-iso.tsx.
// They are original, code-drawn illustrations of what the Mission Control office could look like in a given style.
// They are concepts for this page only. None of them is part of the Mission Control app.
import type { ReactNode } from 'react';
import { Scene, sh, mix, type Person, type Mark } from './office-iso';

const SKIN = ['#F1C9A5', '#D9A47C', '#B07A57', '#8A5A3E'];
const HAIR = ['#2b2220', '#4a3426', '#1c1816', '#7a5b3b', '#c9a56a'];
const pp = (shirt: string, k: number): Person => ({ shirt, skin: SKIN[k % 4], hair: HAIR[(k * 3 + 1) % 5] });
const W = 540;

export type StyleKey = 'japan' | 'nordic' | 'germany' | 'usa' | 'italy' | 'china';

function japan(id: string): ReactNode {
  const s = new Scene(12, 10);
  s.checker('#E4DED0', '#DAD3C2');
  s.shell('#EFEBE2', '#F5F2EA', '#CFC8B8', '#D9D3C4');
  s.wallRect('R', 1.2, 11, 8, 26, '#CFE2EC', '#9AAAB4');
  s.wallLines('R', 1.2, 11, 8, 26, 9, 1, '#9AAAB4');
  s.wallRect('L', 1, 4.2, 12, 28, '#FFFFFF', '#8d8a84');
  s.wallLines('L', 1.3, 3.9, 14, 26, 1, 5, '#9db0c7', 1);
  // free-address lockers along the left wall
  const lock = ['#B9C3CC', '#C8CFD5', '#B9C3CC', '#C8CFD5'];
  lock.forEach((c, k) => {
    s.box(0.15, 5.8 + k * 1.05, 0.7, 1.05, 24, sh(c), 0, 0, { left: mix(c, '#000000', 0.1) });
    s.box(0.85, 5.9 + k * 1.05, 0.04, 0.85, 8, sh('#8b97a3'), 12, 0.1);
  });
  const shirts = ['#2f3d57', '#e8e6df', '#5b6577', '#3e4d44', '#c9c4b8', '#2f3d57'];
  const rowsAt = [1.7, 5.9];
  let n = 0;
  rowsAt.forEach((j0, r) => {
    for (let k = 0; k < 3; k++) {
      const i = 1.6 + k * 1.95;
      const x = i + 0.95;
      s.desk(i, j0, 1.9, 1.1, '#DCCDB0');
      s.desk(i, j0 + 1.1, 1.9, 1.1, '#DCCDB0');
      s.monitor(x, j0 + 0.5, 'j-');
      s.monitor(x, j0 + 1.7, 'j+', '#8fd9c9');
      s.chair(x, j0 - 0.6, '#4b505a', 'j-');
      const mk: Mark | undefined = r === 0 && k === 1 ? 'ask' : r === 1 && k === 2 ? 'block' : undefined;
      if (!(r === 1 && k === 0)) s.person(x, j0 - 0.6, 'j+', pp(shirts[n % 6], n), { mark: mk });
      n++;
      s.chair(x, j0 + 2.8, '#4b505a', 'j+');
      if (!(r === 0 && k === 2)) s.person(x, j0 + 2.8, 'j-', pp(shirts[(n + 2) % 6], n));
      n++;
    }
    // the section head sits at the end of the island, facing down the row
    s.desk(7.6, j0, 1.1, 2.2, '#C9B48E');
    s.monitor(8.0, j0 + 1.1, 'i+', '#8fd9c9');
    s.chair(9.4, j0 + 1.1, '#2f3d57', 'i+');
    s.person(9.4, j0 + 1.1, 'i-', pp('#1f2a3d', 7 + r), { mark: r === 0 ? undefined : 'ask' });
  });
  // a booked meeting room: confidential talks go in a room, not at the desk
  s.desk(10.5, 1.0, 0.9, 1.5, '#EFE7D6');
  s.chair(10.0, 1.7, '#8a8f98', 'i-');
  s.glass(10.2, 0.2, 1.7, 2.7, 26, '#cfe6f2', 0, 0.38);
  s.ball(11.05, 1.55, 33, 2.4, '#D64545', 6, false);
  s.plant(11.4, 9.3, '#b9774a', '#4e8a55');
  s.plant(0.9, 9.5, '#c4c2bb', '#5f9a68', 0.8);
  return s.render(W, 'Japan concept: an open room of facing desk islands', 'Isometric drawing of one open room. Two islands of facing desks with no partitions, a section head at the end of each, lockers along one wall and a small booked meeting room in a corner.', id);
}

function nordic(id: string): ReactNode {
  const s = new Scene(12, 10);
  s.planks('#E8D5B2', '#C9B48C', 5);
  s.shell('#F7F5F0', '#FFFFFF', '#D8C7A6', '#FFFFFF');
  s.wallRect('R', 0.7, 11.3, 3, 70, '#D3E7F1', '#ffffff');
  s.wallLines('R', 0.7, 11.3, 3, 70, 6, 1, '#ffffff', 1.6);
  s.wallRect('L', 0.9, 3.1, 16, 50, '#9DB39C');
  s.wallRect('L', 3.5, 5.7, 16, 50, '#D9A441');
  s.wallRect('L', 6.1, 8.3, 16, 50, '#8FA8BF');
  s.wallRect('L', 8.7, 9.7, 3, 70, '#D3E7F1', '#ffffff');
  // wool rug and sofa along the left wall
  s.patch(0.6, 6.0, 3.6, 3.7, '#CFCFCB', 0.2, '#B7B7B2');
  s.patch(0.9, 6.3, 3.0, 3.1, '#DADAD6', 0.25);
  s.box(0.9, 6.6, 0.9, 2.8, 6, sh('#B7BAC0'));
  s.box(0.45, 6.6, 0.45, 2.8, 14, sh('#A9ACB3'));
  s.box(1.0, 6.8, 0.6, 0.8, 2, sh('#9DB39C'), 6, 0.1);
  s.box(1.0, 8.4, 0.6, 0.8, 2, sh('#D9A441'), 6, 0.1);
  s.cyl(3.0, 8.0, 0.55, 5, sh('#DDBE8C'));
  // long shared table, people on both sides
  s.desk(3.4, 3.9, 6, 1.4, '#FFFFFF', '#CDAE7B', 10);
  const sh1 = ['#C9D3C6', '#F0E4CF', '#7F96A9', '#E4B3A4', '#C9D3C6'];
  [4.2, 6.2, 8.2].forEach((x, k) => {
    s.chair(x, 3.2, '#DDBE8C', 'j-');
    s.person(x, 3.2, 'j+', pp(sh1[k], k), { mark: k === 1 ? 'ask' : undefined });
    s.box(x - 0.3, 4.3, 0.6, 0.42, 0.9, sh('#d6d6d2'), 10, 0.2);
  });
  [4.9, 7.4].forEach((x, k) => {
    s.chair(x, 6.0, '#DDBE8C', 'j+');
    s.person(x, 6.0, 'j-', pp(sh1[k + 2], k + 5), { mark: k === 0 ? 'block' : undefined });
    s.box(x - 0.3, 4.55, 0.6, 0.42, 0.9, sh('#d6d6d2'), 10, 0.2);
  });
  // three pendant lamps
  [4.4, 6.4, 8.4].forEach((x, k) => {
    s.cord(x, 4.6, 66, 54, '#8a8176', 4);
    s.cyl(x, 4.6, 0.42, 5, sh(k === 1 ? '#D9A441' : '#F4F0E8'), 49, 4);
  });
  // standing desks by the right wall
  [2.4, 5.4, 8.4].forEach((x, k) => {
    s.desk(x, 0.7, 1.9, 0.9, '#F3EBDD', '#C4A877', 15);
    s.monitor(x + 0.95, 1.1, 'j+', '#9bdcd0', 15, '#d9d9d4');
    if (k === 1) s.person(x + 0.95, 2.1, 'j-', pp('#E4B3A4', 3), { stand: true, z: 0 });
  });
  // a round table for coffee: round tables leave no head of the table
  s.cyl(9.9, 7.8, 0.9, 8, sh('#FFFFFF', 0.6));
  s.cyl(9.9, 7.8, 0.16, 8, sh('#CDAE7B'), 0, -0.01);
  [[8.5, 7.8], [9.9, 9.2], [11.3, 7.8], [9.9, 6.4]].forEach(([x, y], k) => s.cyl(x, y, 0.32, 5, sh(['#D9A441', '#9DB39C', '#8FA8BF', '#E4B3A4'][k])));
  s.cyl(9.6, 7.6, 0.12, 2.6, sh('#ffffff'), 8, 1);
  s.cyl(10.3, 8.0, 0.12, 2.6, sh('#ffffff'), 8, 1);
  s.cyl(9.9, 8.3, 0.1, 5, sh('#7F96A9'), 8, 1);
  s.person(9.9, 9.2, 'j-', pp('#C9D3C6', 6), { z: 5 });
  s.plant(11.3, 1.0, '#E8E3D6', '#4e8a55', 1.1);
  s.plant(5.6, 9.2, '#E8E3D6', '#5f9a68', 0.9);
  s.plant(0.8, 5.4, '#E8E3D6', '#4e8a55', 0.9);
  return s.render(W, 'Scandinavian concept: daylight, pale wood and a round table', 'Isometric drawing of a bright room with pale wood floor, windows on both walls, a long shared table with pendant lamps, standing desks, a wool rug with a sofa and a round table for coffee.', id);
}

function germany(id: string): ReactNode {
  const s = new Scene(12, 10);
  s.floorRect(0, 0, 12, 10, '#B7B596');
  s.floorPoly([[1, 5.6], [3, 5.9], [5.4, 5.0], [7, 6.5], [9.4, 5.7], [11.4, 6.5], [11.4, 7.5], [9, 6.8], [7, 7.5], [5, 6.2], [3, 6.9], [1, 6.4]], '#C8C5A7');
  s.floorPoly([[2, 1.2], [4.6, 1.8], [6.6, 3.2], [6.2, 4.4], [4, 3.6], [1.6, 2.6]], '#C8C5A7');
  s.shell('#EFEBDD', '#F4F1E6', '#B7B596', '#E3DEC9');
  s.wallRect('R', 0.8, 11.2, 40, 66, '#D6E6EC', '#9AA7A8');
  s.wallLines('R', 0.8, 11.2, 40, 66, 12, 1, '#9AA7A8', 0.8);
  s.wallRect('L', 0.8, 9.2, 40, 66, '#D6E6EC', '#9AA7A8');
  s.wallLines('L', 0.8, 9.2, 40, 66, 10, 1, '#9AA7A8', 0.8);
  const wal = '#8A5A3B';
  const orange = '#D8742B';
  const clusters: { d: [number, number, number, number][]; p: [number, number, Mark | undefined][] }[] = [
    { d: [[2.0, 1.8, 1.7, 1.0], [4.2, 3.2, 1.0, 1.7], [2.6, 4.2, 1.7, 1.0]], p: [[2.85, 1.2, 'ask'], [5.7, 4.05, undefined], [3.45, 5.7, undefined]] },
    { d: [[7.2, 1.6, 1.0, 1.7], [8.9, 3.0, 1.7, 1.0], [7.0, 4.4, 1.7, 1.0]], p: [[7.7, 1.1, undefined], [9.75, 2.4, 'block'], [7.85, 5.9, undefined]] },
    { d: [[3.4, 7.2, 1.7, 1.0], [5.6, 7.8, 1.0, 1.7]], p: [[4.25, 6.6, undefined], [7.3, 8.65, undefined]] },
  ];
  let n = 0;
  clusters.forEach((c, ci) => {
    c.d.forEach(([i, j, w, d], k) => {
      s.desk(i, j, w, d, '#A8744F', wal);
      const alongI = w > d;
      if (alongI) s.monitor(i + w / 2, j + d / 2, 'j+', '#9bd6c8'); else s.monitor(i + w / 2, j + d / 2, 'i+', '#9bd6c8');
      void k;
    });
    c.p.forEach(([x, y, m], k) => {
      s.chair(x, y, orange, null);
      s.person(x, y, k % 2 ? 'j-' : 'j+', pp(['#D8742B', '#6a7a5c', '#e8dcc0', '#8a5a3b'][n % 4], n), { mark: m });
      n++;
    });
    void ci;
  });
  // curved screens and big plants mark the work groups instead of walls
  s.arc(3.9, 3.7, 2.4, Math.PI * 0.95, Math.PI * 1.65, 18, sh('#C7B27A'));
  s.arc(8.3, 3.6, 2.2, Math.PI * 0.9, Math.PI * 1.6, 18, sh('#7C8C6B'));
  s.arc(5.2, 8.4, 2.1, Math.PI * 1.0, Math.PI * 1.55, 18, sh('#C7B27A'));
  [[1.4, 1.2, 1.2], [6.2, 5.6, 1.2], [10.9, 4.7, 1.3], [1.6, 6.6, 1.1], [9.6, 1.1, 1.0]].forEach(([x, y, z], k) => s.plant(x, y, k % 2 ? '#C9B79A' : '#B0804F', k % 2 ? '#4e8a55' : '#5f9a68', z));
  // lateral file cabinets, low enough to see across
  s.box(5.0, 0.4, 2.2, 0.6, 11, sh('#A9A9A0'));
  s.box(0.4, 3.6, 0.6, 1.8, 11, sh('#A9A9A0'));
  // the informal break area
  s.cyl(10.0, 8.0, 0.75, 7, sh('#E8DCC0'));
  [[8.9, 8.0], [10.0, 9.1], [11.1, 8.0]].forEach(([x, y]) => s.chair(x, y, orange, null));
  s.person(10.0, 9.1, 'j-', pp('#6a7a5c', 4), { z: 6 });
  s.box(10.7, 6.5, 0.8, 0.5, 11, sh('#6b6b6b'));
  return s.render(W, 'German Bürolandschaft concept: desk groups on an organic floor plan', 'Isometric drawing of an open floor with no walls between desks. Desk groups sit at different angles, separated by curved screens and large potted plants, with a curving path of lighter carpet and an informal break table.', id);
}

function usa(id: string): ReactNode {
  const s = new Scene(12, 10);
  s.checker('#B9BEC6', '#B2B7BF');
  s.shell('#E6E3DA', '#EDEAE1', '#B9BEC6', '#D9D6CC');
  s.wallRect('R', 1.2, 4.6, 14, 30, '#FFFFFF', '#9a968c');
  s.wallRect('R', 5.4, 9.0, 8, 26, '#CFE0EA', '#9AAAB4');
  const fabric = sh('#98A3AE');
  const cols = [1.0, 3.9, 6.8];
  const rowsJ = [1.2, 4.9];
  const shirtsU = ['#6b7a93', '#e3dfd4', '#8a6f5b', '#4f6a58'];
  let n = 0;
  rowsJ.forEach((j0, r) => {
    cols.forEach((i0, c) => {
      // back and left panels (the sides you see into)
      s.box(i0, j0, 2.9, 0.14, 19, fabric, 0, -0.4);
      s.box(i0, j0, 0.14, 2.7, 19, fabric, 0, -0.4);
      if (c === 2) s.box(i0 + 2.9, j0, 0.14, 2.7, 19, fabric, 0, 0.2);
      // an L-shaped desk, a tackboard and a monitor
      s.desk(i0 + 0.16, j0 + 0.16, 2.6, 0.9, '#D8CBB0', '#8d8a84');
      s.desk(i0 + 0.16, j0 + 1.06, 0.9, 1.1, '#D8CBB0', '#8d8a84');
      s.monitor(i0 + 1.5, j0 + 0.6, 'j+', '#9bd6c8', 9, '#cfc8b5');
      s.box(i0 + 1.0, j0 + 0.2, 0.5, 0.05, 3, sh('#F2D45C'), 13, -0.35);
      s.box(i0 + 1.9, j0 + 0.2, 0.4, 0.05, 3, sh('#E98F7A'), 14, -0.35);
      s.chair(i0 + 1.7, j0 + 1.7, '#5c6672', 'j+');
      const away = (r === 1 && c === 0) || (r === 0 && c === 2);
      if (!away) s.person(i0 + 1.7, j0 + 1.7, 'j-', pp(shirtsU[n % 4], n), { mark: r === 0 && c === 1 ? 'ask' : r === 1 && c === 2 ? 'block' : undefined });
      n++;
    });
  });
  // a corner office with a glass front
  s.box(9.9, 1.0, 1.9, 0.12, 22, sh('#CFC8B8'), 0, -0.5);
  s.box(9.9, 1.0, 0.12, 3.6, 22, sh('#CFC8B8'), 0, -0.5);
  s.desk(10.5, 1.5, 1.2, 2.2, '#8A6B4A', '#6b5a44', 9);
  s.chair(10.2, 2.6, '#2f3d57', 'i-');
  s.person(10.2, 2.6, 'i+', pp('#2f3d57', 9));
  s.glass(9.9, 4.5, 1.9, 0.1, 22, '#cfe6f2', 0, 0.3);
  s.glass(11.7, 1.0, 0.1, 3.6, 22, '#cfe6f2', 0, 0.3);
  // water cooler, printer, plant
  s.cyl(10.8, 7.6, 0.28, 12, sh('#E8E8E4'));
  s.cyl(10.8, 7.6, 0.24, 7, sh('#8EC5E3'), 12, 0.1);
  s.box(9.4, 8.8, 1.1, 0.8, 8, sh('#D6D2C6'));
  s.plant(0.7, 9.3, '#8a8a82', '#4e8a55', 0.9);
  s.plant(11.3, 9.3, '#8a8a82', '#4e8a55', 0.9);
  return s.render(W, 'American cubicle concept: a grid of panel-walled desks', 'Isometric drawing of an office floor. Two rows of three cubicles with fabric panels and L-shaped desks, a few empty, a glass-fronted corner office, a water cooler and a printer.', id);
}

function italy(id: string): ReactNode {
  const s = new Scene(12, 10);
  s.floorRect(0, 0, 12, 10, '#EDE6DA');
  s.chips(['#C9B7A0', '#8FA6A3', '#D9795B', '#E3C16F'], 260, 11);
  s.shell('#F1DDC4', '#F6E6D0', '#D8CBB7', '#E8C9A0');
  [[0.9, 2.8], [3.9, 5.8], [6.9, 8.8]].forEach(([a, b]) => {
    s.wallArch('R', a, b, 4, 62, '#BFE3D6', '#A5703F');
    s.wallRect('R', a + 0.05, b - 0.05, 4, 16, '#8FC09A');
  });
  s.wallArch('L', 6.2, 8.2, 0, 52, '#6b4a3a', '#A5703F');
  s.wallRect('L', 0.8, 5.2, 12, 40, '#F7F1E7', '#c9b99c');
  // espresso bar along the left wall
  s.box(0.3, 1.2, 0.9, 4.0, 11, sh('#2E8F8C'));
  s.box(0.2, 1.1, 1.1, 4.2, 1.6, sh('#F4F0E8'), 11, 0.1);
  s.box(0.5, 3.0, 0.5, 0.7, 5, sh('#c9ccd0'), 12.6, 0.2);
  s.cyl(0.9, 2.2, 0.1, 2.2, sh('#ffffff'), 12.6, 0.2);
  s.person(1.9, 3.3, 'i-', pp('#C8372D', 3), { mark: 'ask' });
  // sculptural desks in bold colour blocks
  const blocks: [number, number, string, string][] = [[3.4, 1.4, '#C8372D', '#2b2b30'], [6.6, 1.4, '#E0A93B', '#2b2b30'], [9.4, 3.4, '#2E8F8C', '#2b2b30']];
  blocks.forEach(([i, j, c], k) => {
    const alongI = k < 2;
    if (alongI) {
      s.box(i, j, 2.4, 1.1, 8, sh(c));
      s.box(i - 0.1, j - 0.1, 2.6, 1.3, 2, sh('#F7F1E7'), 8, 0.1);
      s.monitor(i + 1.2, j + 0.5, 'j+', '#9bd6c8', 10);
      s.chair(i + 1.2, j - 0.7, '#2b2b30', 'j-');
      s.person(i + 1.2, j - 0.7, 'j+', pp(['#2b2b30', '#F7F1E7', '#2E8F8C'][k], k + 1), { mark: k === 1 ? 'block' : undefined });
    } else {
      s.box(i, j, 1.1, 2.4, 8, sh(c));
      s.box(i - 0.1, j - 0.1, 1.3, 2.6, 2, sh('#F7F1E7'), 8, 0.1);
      s.monitor(i + 0.5, j + 1.2, 'i+', '#9bd6c8', 10);
      s.chair(i - 0.8, j + 1.2, '#2b2b30', 'i-');
      s.person(i - 0.8, j + 1.2, 'i+', pp('#E0A93B', 5));
    }
  });
  // round tables and stools for the caffè, under a white globe lamp
  s.cyl(5.6, 6.3, 1.0, 8, sh('#2E8F8C'));
  [[4.1, 6.3], [5.6, 7.9], [7.1, 6.3], [5.6, 4.7]].forEach(([x, y], k) => s.cyl(x, y, 0.3, 5, sh(['#E0A93B', '#C8372D', '#E0A93B', '#C8372D'][k])));
  s.person(5.6, 7.9, 'j-', pp('#F7F1E7', 2), { z: 5 });
  s.cyl(5.2, 6.1, 0.1, 2.4, sh('#ffffff'), 8, 1);
  s.cyl(6.0, 6.6, 0.1, 2.4, sh('#ffffff'), 8, 1);
  s.cord(5.6, 6.3, 70, 52, '#7d7468', 3);
  s.ball(5.6, 6.3, 48, 5.6, '#FBF8F2', 3);
  // a curved green sofa on a round rug
  s.floorEllipse(9.6, 7.4, 2.2, '#E0A93B');
  s.floorEllipse(9.6, 7.4, 1.6, '#EBC365');
  s.arc(9.6, 7.4, 1.25, Math.PI * 0.55, Math.PI * 1.6, 5, sh('#2F5D50'));
  s.arc(9.6, 7.4, 1.65, Math.PI * 0.55, Math.PI * 1.6, 13, sh('#2F5D50'));
  s.plant(11.3, 1.0, '#C77B4E', '#5c9a5e', 1.2);
  s.plant(1.0, 9.0, '#C77B4E', '#5c9a5e', 1.1);
  s.ball(1.0, 9.0, 21, 1.2, '#F0C043', 0.2, false);
  s.ball(1.3, 8.8, 17, 1.2, '#F0C043', 0.2, false);
  return s.render(W, 'Italian concept: bold colour, round tables and arched windows', 'Isometric drawing of a warm room with a speckled terrazzo floor and three arched windows. Colour-block desks in red, yellow and teal, an espresso bar along one wall, a round teal table with stools under a white globe lamp, and a curved green sofa on a round rug.', id);
}

function china(id: string): ReactNode {
  const s = new Scene(12, 10);
  s.floorRect(0, 0, 12, 10, '#CDAB80');
  s.floorLines('#B8956B', 1, 0.5);
  s.floorRect(3.6, 3.0, 4.8, 4.0, '#B9B5AA', '#8F8B80');
  s.floorLines('#A29E93', 0.8, 0.6, 0, [3.6, 3.0, 8.4, 7.0]);
  s.shell('#F1EBDD', '#F6F0E3', '#B99F7A', '#5B5F63');
  // lattice windows on the right wall, red frames
  [[1.0, 3.2], [4.4, 6.6], [7.8, 10.0]].forEach(([a, b]) => {
    s.wallRect('R', a, b, 14, 52, '#E9E4D4', '#A63A2B');
    s.wallLines('R', a, b, 14, 52, 6, 6, '#A63A2B', 0.8);
  });
  s.wallRect('L', 1.0, 4.4, 14, 52, '#E9E4D4', '#A63A2B');
  s.wallLines('L', 1.0, 4.4, 14, 52, 5, 6, '#A63A2B', 0.8);
  const red = sh('#A63A2B');
  // desks on the four sides, facing the courtyard
  [1.2, 3.4, 5.6, 7.8].forEach((x, k) => {
    s.desk(x, 0.8, 1.8, 1.0, '#B07E4F', '#6b4a32');
    s.monitor(x + 0.9, 1.3, 'j+', '#9bd6c8');
    s.chair(x + 0.9, 2.4, '#2f3d57', 'j-');
    if (k !== 2) s.person(x + 0.9, 2.4, 'j-', pp(['#2f3d57', '#8a9a7a', '#e8dcc0', '#7a3d2c'][k], k), { mark: k === 1 ? 'ask' : undefined });
  });
  [4.4, 6.8, 9.2].forEach((x, k) => {
    s.desk(x, 8.2, 1.9, 1.0, '#B07E4F', '#6b4a32');
    s.monitor(x + 0.95, 8.7, 'j-');
    s.chair(x + 0.95, 7.55, '#2f3d57', 'j+');
    if (k !== 1) s.person(x + 0.95, 7.55, 'j+', pp(['#8a9a7a', '#7a3d2c', '#2f3d57'][k], k + 4), { mark: k === 2 ? 'block' : undefined });
  });
  [3.2, 5.1].forEach((y, k) => {
    s.desk(0.6, y, 1.0, 1.8, '#B07E4F', '#6b4a32');
    s.monitor(1.0, y + 0.9, 'i+');
    s.chair(2.35, y + 0.9, '#2f3d57', 'i+');
    s.person(2.35, y + 0.9, 'i-', pp(['#e8dcc0', '#2f3d57'][k], k + 8));
  });
  [3.2, 5.2].forEach((y, k) => {
    s.desk(10.3, y, 1.0, 1.8, '#B07E4F', '#6b4a32');
    s.monitor(10.7, y + 0.9, 'i-');
    s.chair(9.5, y + 0.9, '#2f3d57', 'i-');
    if (k === 0) s.person(9.5, y + 0.9, 'i+', pp('#8a9a7a', 3));
  });
  // the courtyard: a tree, a stone table, red columns and beams
  s.cyl(6.6, 4.8, 0.2, 20, sh('#6b4a32'));
  s.ball(6.6, 4.8, 30, 8.5, '#5f9a68', 3);
  s.ball(5.9, 4.4, 36, 7, '#6fae78', 3);
  s.ball(7.2, 4.6, 40, 6.2, '#7dbb85', 3);
  s.cyl(4.7, 5.6, 0.45, 6, sh('#B5B1A6'));
  [[4.1, 5.6], [5.3, 5.6]].forEach(([x, y]) => s.cyl(x, y, 0.2, 3.4, sh('#B5B1A6')));
  [[3.6, 3.0], [8.4, 3.0], [3.6, 7.0], [8.4, 7.0]].forEach(([x, y]) => s.cyl(x, y, 0.17, 26, red, 0, 2));
  s.box(3.5, 2.9, 5.0, 0.2, 2.5, red, 26, 2);
  s.box(3.5, 2.9, 0.2, 4.2, 2.5, red, 26, 2);
  s.box(8.3, 2.9, 0.2, 4.2, 2.5, red, 26, 2);
  s.box(3.5, 6.9, 5.0, 0.2, 2.5, red, 26, 2);
  [[5.2, 6.9], [7.0, 6.9]].forEach(([x, y]) => { s.cord(x, y, 26, 21, '#6b4a32', 2); s.ball(x, y, 18, 3.2, '#D64545', 2.1); });
  // lunchtime nap corner: two folding beds
  [[1.0, 7.0], [2.4, 7.0]].forEach(([x, y], k) => {
    s.box(x, y, 1.1, 2.0, 3, sh('#8f98a3'));
    s.box(x + 0.05, y + 0.05, 1.0, 1.9, 1.2, sh(k === 0 ? '#7F96A9' : '#C7A27A'), 3, 0.05);
    s.box(x + 0.15, y + 0.12, 0.8, 0.5, 1.4, sh('#F4F0E8'), 4.2, 0.1);
  });
  s.box(1.1, 7.7, 0.9, 1.3, 2.2, sh('#8a9a7a'), 4.2, 0.6);
  s.ball(1.5, 7.35, 9.2, 3.6, SKIN[1], 1.2);
  s.zzz(1.5, 7.35, 17);
  s.plant(11.2, 9.2, '#8f8b80', '#4e8a55', 1.0);
  return s.render(W, 'Chinese concept: rooms around a courtyard, with a lunch-nap corner', 'Isometric drawing of an office built around an open courtyard with a tree, a stone table and red columns. Desks line the four sides facing the courtyard, and a corner has two folding beds, one with a sleeping worker.', id);
}

export const CONCEPTS: Record<StyleKey, (id: string) => ReactNode> = { japan, nordic, germany, usa, italy, china };
