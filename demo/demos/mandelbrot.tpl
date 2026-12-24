{{* Mandelbrot set calculated by a recursive macro. Click any point to zoom in. *}}

{{var columns = 64}}
{{var rows = 30}}
{{var limit = 32}}
{{var step = 3.2 / columns / this.zoom}}
{{var palette = ' .,:;i1tfLCG08@'}}

{{* number of steps before the point runs away *}}
{{var escape = ((cx, cy, x, y, n) => (
	n = limit || x * x + y * y > 4 ? n :
	self.callee(cx, cy, x * x - y * y + cx, 2 * x * y + cy, n + 1)
))}}

<style>
	pre { margin: 0; text-align: center; font: 700 min(2.3vw, 13px)/1.25 ui-monospace, monospace; }
	span { cursor: zoom-in; }
	span:hover { background: #8886; }
	p { text-align: center; }
	button { padding: 8px 16px; border: 1px solid #8886; border-radius: 8px; background: none; color: inherit; font: inherit; cursor: pointer; }
</style>

{{macro point(column, row)}}
	{{var cx = this.x + (column - columns / 2) * step}}
	{{var cy = this.y + (row - rows / 2) * step * 2}}
	{{var n = escape(cx, cy, 0, 0, 0)}}
	{{var char = n = limit ? ' ' : palette[n % palette->length]}}
	{{return '<span style="color: hsl(' + n * 11 + ' 80% 50%)" data-set=\'' +
		[x: cx, y: cy, zoom: this.zoom * 2]->toJSON + '\'>' + char + '</span>'}}
{{/macro}}

<pre>{{range(0, rows - 1)->map(row => range(0, columns - 1)->map(column => point(column, row))->join)->join('\n')}}</pre>

<p>
	Zoom: {{this.zoom}}
	{{if this.zoom > 1}}<button data-set='{"x": -0.6, "y": 0, "zoom": 1}'>Reset</button>{{/if}}
</p>
