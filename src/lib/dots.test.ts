import {describe,it,expect} from 'vitest';
import {alphaBar,reconstructionT,DIM} from './dots';
describe('prototype diffusion schedule',()=>{
 it('reconstructs at t <= 0 without negative square-root noise',()=>{expect(alphaBar(0)).toBe(1);expect(alphaBar(-1)).toBe(1);});
 it('uses the cosine schedule and 2.2 reconstruction exponent',()=>{expect(alphaBar(.5)).toBeCloseTo(Math.cos((.5+.008)/1.008*Math.PI/2)**2,12);expect(reconstructionT(.5)).toBeCloseTo(.5**2.2,12);expect(reconstructionT(1)).toBe(0);expect(reconstructionT(2)).toBe(0);});
 it('samples 112 original 122 by 101 slices in 12 columns',()=>{expect(DIM).toEqual({x:122,y:101,z:112,cols:12});});
});
