{{* Bar chart: what the scales would show on other planets. SVG is just a text, so a template can draw it. *}}

{{var gravity = [
	Moon: 0.166, Mars: 0.377, Mercury: 0.378, Uranus: 0.889, Venus: 0.907,
	Saturn: 0.916, Earth: 1, Neptune: 1.12, Jupiter: 2.36
]}}

{{var weight = this.weight}}
{{var step = 36}}
{{var left = 90}}
{{var scale = 340 / getMax(gravity->values)}}

<style>
	svg { display: block; max-width: 560px; margin: auto; font: 15px system-ui, sans-serif; }
	text { fill: currentColor; }
	rect { fill: #1c7ed6; }
	.earth { fill: #2f9e44; }
	nav { display: flex; justify-content: center; gap: 8px; margin-top: 12px; }
	button { padding: 8px 14px; border: 1px solid #8886; border-radius: 8px; background: none; color: inherit; font: inherit; cursor: pointer; }
</style>

<svg viewBox="0 0 520 {{gravity->length * step}}" role="img" aria-label="Weight on other planets">
	{{for name:value in gravity}}
		{{var y = self.index * step}}
		{{var width = (value * scale)->toRound}}
		<text x="{{left - 10}}" y="{{y + 23}}" text-anchor="end">{{name}}</text>
		<rect class="{{name->toLowerCase}}" x="{{left}}" y="{{y + 5}}" width="{{width}}" height="{{step - 10}}" rx="4" />
		<text x="{{left + width + 8}}" y="{{y + 23}}">{{(weight * value)->toFixed(1)}} kg</text>
	{{/for}}
</svg>

<nav>
	<button data-set='{"weight": {{getMax(weight - 5, 5)}}}'>− 5 kg</button>
	<button data-set='{"weight": {{weight + 5}}}'>+ 5 kg</button>
</nav>
