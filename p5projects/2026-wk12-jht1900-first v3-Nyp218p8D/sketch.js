// https://editor.p5js.org/jht9629-nyu/sketches/Nyp218p8D
// 2026-wk12-jht1900-first v3
// p5@0.10.2 -- no grid

var dim = 256;

function setup() { 
  createCanvas(dim, dim);
	draw1();
} 

function draw() { 
}
function draw1() { 
  background(color(0, 0, 0));
	var r = 0;
	var g = 0;
	var b = 0;
	for (var y = 0; y < dim; y++) {
		for (var x = 0; x < dim; x++) {
			stroke(color(g,r,b));
			point(x,y);
			r++;
			if (r > 255) {
				r = 0;
				g++;
				if (g > 255) {
					g = 0;
					b++;
					if (b > 255) {
						b = 0;
					}
				}
			}
		}
	}
	console.log('r='+r+' g='+g+' b='+b);
}

// https://editor.p5js.org/jht1900/sketches/r1FHIxu0b
// Exotic rose BLACK -first sketch

// https://editor.p5js.org/jht9629-nyu/sketches/JNg4mEKQX
// 2026-wk12-jht1900-first v2
// p5@1.11.13 grid!

// https://editor.p5js.org/jht9629-nyu/sketches/bp3xsrrUw
// 2026-wk12-jht1900-first v1
// p5@2.3.4 - shows grid, no grid in p5.js/0.5.11
