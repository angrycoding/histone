{{*
	Infinite calendar. The only input is a number of months from now:
	0 is the current month, 1 is the next one, -12 is a year ago.
*}}

{{var offset = this->isInt ? this : 0}}

{{var month = (n => getDate('^M' + (n < 0 ? '' : '+') + n + 'M'))}}
{{var daysIn = (date => getDaysInMonth(date.year, date.month))}}

{{var date = month(offset)}}
{{var today = getDate}}
{{var count = daysIn(date)}}
{{var prevCount = daysIn(month(offset - 1))}}
{{var skip = getDayOfWeek(date.year, date.month, 1) - 1}}

<style>
	.calendar { max-width: 420px; margin: auto; text-align: center; }
	header { display: flex; align-items: center; gap: 4px; }
	h1 { flex: 1; margin: 0; font-size: 22px; }
	button { min-width: 40px; height: 40px; border: 0; border-radius: 8px; background: none; color: inherit; font: inherit; cursor: pointer; }
	button:hover { background: #8883; }
	.grid { display: grid; grid-template-columns: repeat(7, 1fr); margin: 12px 0; }
	.grid * { line-height: 44px; }
	.name { font-size: 13px; opacity: .6; }
	.weekend { color: #d9480f; }
	.other { opacity: .3; }
	.today { width: 44px; margin: auto; border-radius: 50%; background: #d9480f; color: #fff; font-weight: 700; }
</style>

<div class="calendar">

	<header>
		<button data-set="{{offset - 12}}" aria-label="Previous year">«</button>
		<button data-set="{{offset - 1}}" aria-label="Previous month">‹</button>
		<h1>{{date->toString('MMMM YYYY')}}</h1>
		<button data-set="{{offset + 1}}" aria-label="Next month">›</button>
		<button data-set="{{offset + 12}}" aria-label="Next year">»</button>
	</header>

	<div class="grid">

		{{for day in range(1, 7)}}
			<div class="name">{{getWeekDayNameShort(day)}}</div>
		{{/for}}

		{{* always six weeks, so the height never changes *}}
		{{for day in range(1 - skip, 42 - skip)}}
			{{if day < 1}}
				<div class="other">{{prevCount + day}}</div>
			{{elseif day > count}}
				<div class="other">{{day - count}}</div>
			{{elseif offset = 0 && day = today.day}}
				<div class="today">{{day}}</div>
			{{else}}
				<div class="{{(day + skip - 1) % 7 > 4 ? 'weekend' : ''}}">{{day}}</div>
			{{/if}}
		{{/for}}

	</div>

	{{if offset != 0}}
		<button data-set="0">Back to today</button>
	{{/if}}

</div>
