{{*
	Conway's Game of Life. The template draws the board and also calculates
	the next generation, which goes back to the data when you press "Next".
	Click the cells to change them.
*}}

{{var rows = this.cells}}
{{var height = rows->length}}
{{var width = rows[0]->length}}

{{* the board is a torus: the edges are connected *}}
{{var alive = ((x, y) => rows[(y + height) % height][(x + width) % width] = '#')}}

{{var neighbours = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]]}}

{{var nextCell = ((x, y) => {{
	{{var count = neighbours->filter(n => alive(x + n[0], y + n[1]))->length}}
	{{return count = 3 || (count = 2 && alive(x, y)) ? '#' : '.'}}
}})}}

{{var columns = range(0, width - 1)}}
{{var next = range(0, height - 1)->map(y => columns->map(x => nextCell(x, y))->join)}}
{{var step = [cells: next, generation: this.generation + 1]->toJSON->htmlentities}}

<style>
	.life { max-width: 380px; margin: auto; }
	.board { display: grid; grid-template-columns: repeat({{width}}, 1fr); gap: 2px; }
	.board button { aspect-ratio: 1; padding: 0; border: 0; border-radius: 3px; background: #8882; cursor: pointer; }
	.board .alive { background: #2f9e44; }
	footer { display: flex; align-items: center; gap: 8px; margin-top: 14px; }
	footer button { padding: 8px 16px; border: 1px solid #8886; border-radius: 8px; background: none; color: inherit; font: inherit; cursor: pointer; }
	footer span { margin-left: auto; font-variant-numeric: tabular-nums; }
</style>

<div class="life">

	<div class="board">
		{{for y in range(0, height - 1)}}
			{{var row = rows[y]}}
			{{for x in columns}}
				{{var on = row[x] = '#'}}
				{{var changed = (x ? row->slice(0, x) : '') + (on ? '.' : '#') + (x < width - 1 ? row->slice(x + 1) : '')}}
				<button class="{{on ? 'alive' : ''}}" aria-label="{{x + 1}}, {{y + 1}}" data-set='{"cells.{{y}}": "{{changed}}"}'></button>
			{{/for}}
		{{/for}}
	</div>

	<footer>
		<button data-set='{"play": {{!this.play}}}'>{{this.play ? 'Pause' : 'Play'}}</button>
		<button data-set="{{step}}" {{if this.play}}data-after="150"{{/if}}>Next</button>
		<span>Generation {{this.generation}}</span>
	</footer>

</div>
